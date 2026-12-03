<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\CarUserRole;
use App\Models\Car;
use App\Models\User;
use Illuminate\Validation\ValidationException;

final readonly class CreateCarUser
{
    /**
     * Adds the registered user with the given email to the car as a co-driver.
     * An unknown email and an existing member get the same message, so this
     * cannot be used to probe which emails are registered.
     *
     * @throws ValidationException
     */
    public function handle(Car $car, string $email): User
    {
        $user = User::query()->where('email', $email)->first();

        if ($user === null || $car->users()->whereKey($user->id)->exists()) {
            throw ValidationException::withMessages([
                'email' => 'That email address could not be added as a co-driver.',
            ]);
        }

        $car->users()->attach($user->id, ['role' => CarUserRole::CoDriver]);

        return $user;
    }
}
