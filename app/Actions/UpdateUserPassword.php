<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\User;
use Illuminate\Support\Str;
use SensitiveParameter;

final readonly class UpdateUserPassword
{
    /**
     * Change the password and rotate the remember token, so "remember me"
     * cookies issued with the old password stop working on every device.
     */
    public function handle(User $user, #[SensitiveParameter] string $password): void
    {
        $user->update([
            'password' => $password,
            'remember_token' => Str::random(60),
        ]);
    }
}
