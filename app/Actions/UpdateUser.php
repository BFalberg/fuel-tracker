<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\User;

final readonly class UpdateUser
{
    public function handle(User $user, string $name, string $email): void
    {
        $user->update([
            'name' => $name,
            'email' => $email,
            ...($user->email !== $email ? ['email_verified_at' => null] : []),
        ]);
    }
}
