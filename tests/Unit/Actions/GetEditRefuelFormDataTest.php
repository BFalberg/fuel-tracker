<?php

declare(strict_types=1);

use App\Actions\GetEditRefuelFormData;
use App\Models\Car;
use App\Models\GasStation;
use App\Models\Refuel;
use App\Models\User;

it('returns every car and station with the bounds of the refuel', function (): void {
    $user = User::factory()->create();
    $car = Car::factory()->ownedBy($user)->create();
    Car::factory()->ownedBy($user)->archived()->create();
    GasStation::factory()->count(2)->create();
    Refuel::factory()->forCar($car)->withoutStation()->create(['mileage' => 1000, 'refueled_at' => '2026-07-01 08:00:00']);
    $middle = Refuel::factory()->forCar($car)->withoutStation()->create(['mileage' => 2000, 'refueled_at' => '2026-07-10 08:00:00']);
    Refuel::factory()->forCar($car)->withoutStation()->create(['mileage' => 3000, 'refueled_at' => '2026-07-20 08:00:00']);

    $data = resolve(GetEditRefuelFormData::class)->handle($user, $middle);

    expect($data['cars'])->toHaveCount(2)
        ->and($data['gasStations'])->toHaveCount(2)
        ->and($data['mileageBounds'])->toBe(['min' => 1000, 'max' => 3000])
        ->and($data['refueledAtBounds']['min']?->toDateTimeString())->toBe('2026-07-01 08:00:00')
        ->and($data['refueledAtBounds']['max']?->toDateTimeString())->toBe('2026-07-20 08:00:00');
});

it('gives a single refuel no bounds', function (): void {
    $user = User::factory()->create();
    $refuel = Refuel::factory()->forCar(Car::factory()->ownedBy($user)->create())->create();

    $data = resolve(GetEditRefuelFormData::class)->handle($user, $refuel);

    expect($data['mileageBounds'])->toBe(['min' => null, 'max' => null])
        ->and($data['refueledAtBounds'])->toBe(['min' => null, 'max' => null]);
});
