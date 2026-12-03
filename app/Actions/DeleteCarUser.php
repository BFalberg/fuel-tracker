<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Car;
use App\Models\User;
use Illuminate\Validation\ValidationException;

final readonly class DeleteCarUser
{
    /**
     * @throws ValidationException
     */
    public function handle(Car $car, User $user): void
    {
        if ($car->users()->detach($user->id) === 0) {
            throw ValidationException::withMessages([
                'user' => 'That user is not a member of this car.',
            ]);
        }
    }
}
