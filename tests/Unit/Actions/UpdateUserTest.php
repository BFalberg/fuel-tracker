<?php

declare(strict_types=1);

use App\Actions\UpdateUser;
use App\Models\User;

it('may update a user', function (): void {
    $user = User::factory()->create([
        'name' => 'Old Name',
        'email' => 'old@email.com',
    ]);

    resolve(UpdateUser::class)->handle($user, 'New Name', 'old@email.com');

    expect($user->refresh()->name)->toBe('New Name')
        ->and($user->email)->toBe('old@email.com');
});

it('resets email verification when the email changes', function (): void {
    $user = User::factory()->create([
        'email' => 'old@email.com',
        'email_verified_at' => now(),
    ]);

    resolve(UpdateUser::class)->handle($user, $user->name, 'new@email.com');

    expect($user->refresh()->email)->toBe('new@email.com')
        ->and($user->email_verified_at)->toBeNull();
});

it('keeps email verification when the email stays the same', function (): void {
    $user = User::factory()->create([
        'email' => 'same@email.com',
        'email_verified_at' => now(),
    ]);

    resolve(UpdateUser::class)->handle($user, 'Updated Name', 'same@email.com');

    expect($user->refresh()->email_verified_at)->not->toBeNull()
        ->and($user->name)->toBe('Updated Name');
});
