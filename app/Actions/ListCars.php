<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\CarUserRole;
use App\Models\Car;
use App\Models\CarUser;
use App\Models\User;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Support\Collection;

final readonly class ListCars
{
    /**
     * @return Collection<int, array{id: int, name: string, registration_number: string, is_electric: bool, is_archived: bool, users: Collection<int, array{id: int, name: string}>, pivot: array{role: CarUserRole}, can_delete: bool}>
     */
    public function handle(User $user): Collection
    {
        return $user->cars()
            ->withCount(['refuels', 'carExpenses'])
            ->with(['users' => fn (BelongsToMany $q): BelongsToMany => $q->wherePivot('role', CarUserRole::Owner)->select('users.id', 'users.name')])
            ->orderByRaw('cars.archived_at IS NULL DESC')
            ->latest('cars.created_at')
            ->get(['cars.id', 'cars.name', 'cars.registration_number', 'cars.is_electric', 'cars.archived_at'])
            ->map(fn (Car $car): array => [
                'id' => $car->id,
                'name' => $car->name,
                'registration_number' => $car->registration_number,
                'is_electric' => $car->is_electric,
                'is_archived' => $car->isArchived(),
                'users' => $car->users->map(fn (User $user): array => [
                    'id' => $user->id,
                    'name' => $user->name,
                ])->values(),
                'pivot' => ['role' => CarUser::of($car)->role],
                'can_delete' => $car->refuels_count === 0 && $car->car_expenses_count === 0,
            ]);
    }
}
