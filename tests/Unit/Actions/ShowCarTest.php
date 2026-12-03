<?php

declare(strict_types=1);

use App\Actions\ShowCar;
use App\Enums\CarUserRole;
use App\Models\Car;
use App\Models\User;

it('returns the car with only its owners loaded', function (): void {
    $owner = User::factory()->create();
    $car = Car::factory()->ownedBy($owner)->create();
    $car->users()->attach(User::factory()->create()->id, ['role' => CarUserRole::CoDriver]);

    $shown = resolve(ShowCar::class)->handle($car);

    expect($shown->relationLoaded('users'))->toBeTrue()
        ->and($shown->users->pluck('id')->all())->toBe([$owner->id]);
});
