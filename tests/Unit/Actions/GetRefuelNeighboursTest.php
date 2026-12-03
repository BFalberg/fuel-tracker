<?php

declare(strict_types=1);

use App\Actions\GetRefuelNeighbours;
use App\Models\Car;
use App\Models\Refuel;

it('returns the neighbouring refuels by mileage', function (): void {
    $car = Car::factory()->create();
    $previous = Refuel::factory()->forCar($car)->create(['mileage' => 1000, 'refueled_at' => '2026-07-01 08:00:00']);
    $middle = Refuel::factory()->forCar($car)->create(['mileage' => 2000, 'refueled_at' => '2026-07-10 08:00:00']);
    $next = Refuel::factory()->forCar($car)->create(['mileage' => 3000, 'refueled_at' => '2026-07-20 08:00:00']);
    Refuel::factory()->create(['mileage' => 1500]);

    ['previous' => $foundPrevious, 'next' => $foundNext] = resolve(GetRefuelNeighbours::class)->handle($car, $middle);

    expect($foundPrevious?->id)->toBe($previous->id)
        ->and($foundPrevious?->mileage)->toBe(1000)
        ->and($foundPrevious?->refueled_at->toDateTimeString())->toBe('2026-07-01 08:00:00')
        ->and($foundNext?->id)->toBe($next->id)
        ->and($foundNext?->refueled_at->toDateTimeString())->toBe('2026-07-20 08:00:00');
});

it('returns no neighbours for a single refuel', function (): void {
    $refuel = Refuel::factory()->create();

    expect(resolve(GetRefuelNeighbours::class)->handle($refuel->car, $refuel))->toBe(['previous' => null, 'next' => null]);
});

it('gives a new refuel the highest-mileage refuel as its previous neighbour', function (): void {
    $car = Car::factory()->create();
    $highest = Refuel::factory()->forCar($car)->create(['mileage' => 3000]);
    Refuel::factory()->forCar($car)->create(['mileage' => 1000]);
    Refuel::factory()->create(['mileage' => 9000]);

    ['previous' => $previous, 'next' => $next] = resolve(GetRefuelNeighbours::class)->handle($car);

    expect($previous?->id)->toBe($highest->id)
        ->and($next)->toBeNull();
});

it('gives a new refuel on a car without refuels no neighbours', function (): void {
    expect(resolve(GetRefuelNeighbours::class)->handle(Car::factory()->create()))->toBe(['previous' => null, 'next' => null]);
});
