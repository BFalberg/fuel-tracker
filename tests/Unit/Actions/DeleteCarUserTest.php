<?php

declare(strict_types=1);

use App\Actions\DeleteCarUser;
use App\Enums\CarUserRole;
use App\Models\Car;
use App\Models\User;
use Illuminate\Validation\ValidationException;

it('removes the user from the car', function (): void {
    $owner = User::factory()->create();
    $coDriver = User::factory()->create();
    $car = Car::factory()->ownedBy($owner)->create();
    $car->users()->attach($coDriver->id, ['role' => CarUserRole::CoDriver]);

    resolve(DeleteCarUser::class)->handle($car, $coDriver);

    expect($car->users()->pluck('users.id')->all())->toBe([$owner->id]);
});

it('fails for a user who is not on the car', function (): void {
    $car = Car::factory()->ownedBy(User::factory()->create())->create();

    expect(fn () => resolve(DeleteCarUser::class)->handle($car, User::factory()->create()))
        ->toThrow(ValidationException::class, 'That user is not a member of this car.');

    expect($car->users()->count())->toBe(1);
});
