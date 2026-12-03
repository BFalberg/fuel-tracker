<?php

declare(strict_types=1);

use App\Actions\CalculateKilometersDriven;
use App\Models\Car;

it('counts from the starting mileage when the car has one', function (): void {
    $car = Car::factory()->make(['start_milage' => 500]);

    expect(resolve(CalculateKilometersDriven::class)->handle($car, [1000, 1500]))->toBe(1000);
});

it('counts from the first refuel when the starting mileage is unknown', function (): void {
    $car = Car::factory()->make(['start_milage' => null]);

    expect(resolve(CalculateKilometersDriven::class)->handle($car, [1500, 1000]))->toBe(500);
});

it('is zero without refuels', function (): void {
    expect(resolve(CalculateKilometersDriven::class)->handle(Car::factory()->make(['start_milage' => 500]), []))->toBe(0);
});

it('never goes negative for a starting mileage above every refuel', function (): void {
    expect(resolve(CalculateKilometersDriven::class)->handle(Car::factory()->make(['start_milage' => 5000]), [1000]))->toBe(0);
});
