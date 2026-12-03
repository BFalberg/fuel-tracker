<?php

declare(strict_types=1);

use App\Actions\UpdateCar;
use App\Enums\RefuelType;
use App\Models\Car;
use App\Models\Refuel;

it('may update a car', function (): void {
    $car = Car::factory()->create(['name' => 'Old', 'sale_price' => 100]);

    $updated = resolve(UpdateCar::class)->handle($car, ['name' => 'New']);

    expect($updated->refresh()->name)->toBe('New')
        ->and($updated->sale_price)->toBe('100.00');
});

it('archives a car and keeps the original archive date on later saves', function (): void {
    $car = Car::factory()->create();

    $this->travelTo(now()->subWeek());
    resolve(UpdateCar::class)->handle($car, ['is_archived' => true]);
    $archivedAt = $car->refresh()->archived_at;
    $this->travelBack();

    resolve(UpdateCar::class)->handle($car, ['name' => 'Renamed', 'is_archived' => true]);

    expect($archivedAt)->not->toBeNull()
        ->and($car->refresh()->archived_at?->equalTo($archivedAt))->toBeTrue();
});

it('restores an archived car', function (): void {
    $car = Car::factory()->archived()->create();

    resolve(UpdateCar::class)->handle($car, ['is_archived' => false]);

    expect($car->refresh()->isArchived())->toBeFalse();
});

it('retypes the refuels of a car that changes between electric and fossil', function (bool $isElectric, RefuelType $type): void {
    $car = Car::factory()->create(['is_electric' => ! $isElectric]);
    $refuels = Refuel::factory()->forCar($car)->count(2)->sequence(['mileage' => 1000], ['mileage' => 2000])->create();
    $otherRefuel = Refuel::factory()->forCar(Car::factory()->create(['is_electric' => ! $isElectric]))->create();

    resolve(UpdateCar::class)->handle($car, ['is_electric' => $isElectric]);

    expect($refuels->map(fn (Refuel $refuel): RefuelType => $refuel->refresh()->type)->unique()->all())->toBe([$type])
        ->and($otherRefuel->refresh()->type)->toBe(RefuelType::forElectric(! $isElectric));
})->with([
    'to electric' => [true, RefuelType::Charge],
    'to fossil' => [false, RefuelType::Fossil],
]);
