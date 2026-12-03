<?php

declare(strict_types=1);

use App\Actions\DeleteUser;
use App\Models\Car;
use App\Models\CarExpense;
use App\Models\GasStation;
use App\Models\Refuel;
use App\Models\User;
use Illuminate\Validation\ValidationException;

it('may delete a user', function (): void {
    $user = User::factory()->create();

    resolve(DeleteUser::class)->handle($user);

    expect($user->fresh())->toBeNull();
});

it('deletes the cars the user owns alone together with their history', function (): void {
    $user = User::factory()->create();
    $car = Car::factory()->ownedBy($user)->create();
    $gasStation = GasStation::factory()->create();
    Refuel::factory()->forCar($car)->create(['gas_station_id' => $gasStation->id]);
    CarExpense::factory()->forCar($car)->create();

    resolve(DeleteUser::class)->handle($user);

    expect($user->fresh())->toBeNull()
        ->and($car->fresh())->toBeNull()
        ->and(Refuel::query()->count())->toBe(0)
        ->and(CarExpense::query()->count())->toBe(0)
        ->and($gasStation->fresh())->not->toBeNull();
});

it('keeps the cars of other owners and only removes the co-driver membership', function (): void {
    $owner = User::factory()->create();
    $coDriver = User::factory()->create();
    $car = Car::factory()->ownedBy($owner)->create();
    $car->users()->attach($coDriver->id, ['role' => 'co_driver']);
    Refuel::factory()->forCar($car)->create();

    resolve(DeleteUser::class)->handle($coDriver);

    expect($coDriver->fresh())->toBeNull()
        ->and($car->fresh())->not->toBeNull()
        ->and($car->users()->pluck('users.id')->all())->toBe([$owner->id])
        ->and($car->refuels()->count())->toBe(1);
});

it('refuses to delete a user who owns a car that has co-drivers', function (): void {
    $owner = User::factory()->create();
    $coDriver = User::factory()->create();
    $sharedCar = Car::factory()->ownedBy($owner)->create(['name' => 'Family Volvo']);
    $sharedCar->users()->attach($coDriver->id, ['role' => 'co_driver']);
    $soloCar = Car::factory()->ownedBy($owner)->create();

    expect(fn () => resolve(DeleteUser::class)->handle($owner))
        ->toThrow(ValidationException::class, 'Remove the co-drivers from Family Volvo');

    expect($owner->fresh())->not->toBeNull()
        ->and($sharedCar->fresh())->not->toBeNull()
        ->and($soloCar->fresh())->not->toBeNull();
});
