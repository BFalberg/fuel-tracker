<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Car;
use Illuminate\Support\Facades\DB;

final readonly class UpdateCar
{
    /**
     * Archiving keeps the original archive date when the car is saved again.
     * A change between electric and fossil retypes every refuel of the car,
     * so a refuel's type always matches the car it belongs to.
     *
     * @param  array<string, mixed>  $attributes
     */
    public function handle(Car $car, array $attributes): Car
    {
        if (array_key_exists('is_archived', $attributes)) {
            $attributes['archived_at'] = $attributes['is_archived'] ? ($car->archived_at ?? now()) : null;
            unset($attributes['is_archived']);
        }

        return DB::transaction(function () use ($car, $attributes): Car {
            $car->update($attributes);

            if ($car->wasChanged('is_electric')) {
                $car->refuels()->update(['type' => $car->refuelType()]);
            }

            return $car;
        });
    }
}
