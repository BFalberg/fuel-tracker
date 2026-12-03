<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\CarUserRole;
use App\Models\Car;
use App\Models\CarUser;
use App\Models\User;
use Illuminate\Support\Collection;

final readonly class ListCarUsers
{
    /**
     * Every member of the car with the role they hold on it.
     *
     * @return Collection<int, array{id: int, name: string, email: string, role: CarUserRole}>
     */
    public function handle(Car $car): Collection
    {
        return $car->users()->get(['users.id', 'users.name', 'users.email'])->map(fn (User $user): array => [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => CarUser::of($user)->role,
        ]);
    }
}
