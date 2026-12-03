<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\CarUserRole;
use App\Models\Car;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

final readonly class ShowCar
{
    /**
     * The car with its owners, for the car's own page.
     */
    public function handle(Car $car): Car
    {
        return $car->load(['users' => fn (BelongsToMany $q): BelongsToMany => $q->wherePivot('role', CarUserRole::Owner)->select('users.id', 'users.name')]);
    }
}
