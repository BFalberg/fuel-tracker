<?php

declare(strict_types=1);

use App\Actions\ListCarUsers;
use App\Enums\CarUserRole;
use App\Models\Car;
use App\Models\User;

it('lists every member of the car with their role', function (): void {
    $owner = User::factory()->create(['name' => 'Owner', 'email' => 'owner@example.com']);
    $coDriver = User::factory()->create(['name' => 'Co', 'email' => 'co@example.com']);
    $car = Car::factory()->ownedBy($owner)->create();
    $car->users()->attach($coDriver->id, ['role' => CarUserRole::CoDriver]);
    Car::factory()->ownedBy(User::factory()->create())->create();

    expect(resolve(ListCarUsers::class)->handle($car)->sortBy('id')->values()->all())->toBe([
        ['id' => $owner->id, 'name' => 'Owner', 'email' => 'owner@example.com', 'role' => CarUserRole::Owner],
        ['id' => $coDriver->id, 'name' => 'Co', 'email' => 'co@example.com', 'role' => CarUserRole::CoDriver],
    ]);
});
