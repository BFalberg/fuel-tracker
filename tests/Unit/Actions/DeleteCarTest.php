<?php

declare(strict_types=1);

use App\Actions\DeleteCar;
use App\Models\Car;
use App\Models\CarExpense;
use App\Models\Refuel;
use Illuminate\Validation\ValidationException;

it('may delete a car', function (): void {
    $car = Car::factory()->create();

    resolve(DeleteCar::class)->handle($car);

    expect($car->exists)->toBeFalse();
});

it('refuses to delete a car with history', function (string $history): void {
    $car = Car::factory()->create();
    $history === 'refuel'
        ? Refuel::factory()->forCar($car)->create()
        : CarExpense::factory()->forCar($car)->create();

    expect(fn () => resolve(DeleteCar::class)->handle($car))
        ->toThrow(ValidationException::class, 'This car has refuels or expenses recorded and cannot be deleted.');

    expect(Car::query()->whereKey($car->id)->exists())->toBeTrue();
})->with([
    'a refuel' => 'refuel',
    'an expense' => 'expense',
]);
