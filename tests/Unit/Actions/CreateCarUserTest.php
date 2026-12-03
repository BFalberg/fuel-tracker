<?php

declare(strict_types=1);

use App\Actions\CreateCarUser;
use App\Enums\CarUserRole;
use App\Models\Car;
use App\Models\CarUser;
use App\Models\User;
use Illuminate\Validation\ValidationException;

it('adds the user with the email to the car as a co-driver', function (): void {
    $car = Car::factory()->ownedBy(User::factory()->create())->create();
    $user = User::factory()->create(['email' => 'codriver@example.com']);

    $added = resolve(CreateCarUser::class)->handle($car, 'codriver@example.com');

    $member = $car->users()->whereKey($user->id)->sole();

    expect($added->is($user))->toBeTrue()
        ->and(CarUser::of($member)->role)->toBe(CarUserRole::CoDriver);
});

it('gives one error for an unknown email and an existing member', function (string $email): void {
    $car = Car::factory()->ownedBy(User::factory()->create(['email' => 'owner@example.com']))->create();

    expect(fn () => resolve(CreateCarUser::class)->handle($car, $email))
        ->toThrow(ValidationException::class, 'That email address could not be added as a co-driver.');

    expect($car->users()->count())->toBe(1);
})->with([
    'unknown email' => 'nobody@example.com',
    'existing member' => 'owner@example.com',
]);
