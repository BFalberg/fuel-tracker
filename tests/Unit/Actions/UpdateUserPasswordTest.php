<?php

declare(strict_types=1);

use App\Actions\UpdateUserPassword;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

it('may update a user password', function (): void {
    $user = User::factory()->create([
        'password' => Hash::make('old-password'),
    ]);

    $action = resolve(UpdateUserPassword::class);

    $action->handle($user, 'new-password');

    expect(Hash::check('new-password', $user->refresh()->password))->toBeTrue()
        ->and(Hash::check('old-password', $user->password))->toBeFalse();
});

it('rotates the remember token', function (): void {
    $user = User::factory()->create(['remember_token' => 'old-remember-token']);

    resolve(UpdateUserPassword::class)->handle($user, 'new-password');

    expect($user->refresh()->remember_token)->not->toBe('old-remember-token')
        ->toHaveLength(60);
});
