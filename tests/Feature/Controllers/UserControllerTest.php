<?php

declare(strict_types=1);

use App\Models\Car;
use App\Models\Refuel;
use App\Models\User;

it('does not offer registration', function (string $method): void {
    $this->{$method}('/register', [
        'name' => 'Test User',
        'email' => 'test@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
    ])->assertNotFound();

    expect(User::query()->count())->toBe(0);
})->with(['get', 'post']);

it('may delete the account', function (): void {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->delete(route('user.destroy'), ['password' => 'password'])
        ->assertSessionHasNoErrors()
        ->assertRedirectToRoute('home');

    $this->assertGuest();
    expect($user->fresh())->toBeNull();
});

it('requires the correct password to delete the account', function (): void {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->fromRoute('user-profile.edit')
        ->delete(route('user.destroy'), ['password' => 'wrong-password'])
        ->assertSessionHasErrors('password')
        ->assertRedirectToRoute('user-profile.edit');

    expect($user->fresh())->not->toBeNull();
});

it('deletes the cars the user owns alone along with the account', function (): void {
    $user = User::factory()->create();
    $car = Car::factory()->ownedBy($user)->create();
    Refuel::factory()->forCar($car)->create();

    $this->actingAs($user)
        ->delete(route('user.destroy'), ['password' => 'password'])
        ->assertSessionHasNoErrors()
        ->assertRedirectToRoute('home');

    $this->assertGuest();
    expect($user->fresh())->toBeNull()
        ->and($car->fresh())->toBeNull();
});

it('refuses to delete the account while an owned car has co-drivers', function (): void {
    $user = User::factory()->create();
    $car = Car::factory()->ownedBy($user)->create();
    $car->users()->attach(User::factory()->create()->id, ['role' => 'co_driver']);

    $this->actingAs($user)
        ->fromRoute('user-profile.edit')
        ->delete(route('user.destroy'), ['password' => 'password'])
        ->assertSessionHasErrors('account')
        ->assertRedirectToRoute('user-profile.edit');

    $this->assertAuthenticatedAs($user);
    expect($user->fresh())->not->toBeNull()
        ->and($car->fresh())->not->toBeNull();
});

it('throttles account deletion attempts', function (): void {
    $user = User::factory()->create();

    foreach (range(1, 6) as $attempt) {
        $this->actingAs($user)
            ->delete(route('user.destroy'), ['password' => 'wrong-password'])
            ->assertSessionHasErrors('password');
    }

    $this->actingAs($user)
        ->delete(route('user.destroy'), ['password' => 'wrong-password'])
        ->assertTooManyRequests();
});
