<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Car;

final readonly class CalculateKilometersDriven
{
    /**
     * The distance the car has been driven since tracking began, up to its
     * latest odometer reading. Tracking begins at the car's starting mileage,
     * or at its first refuel when the starting mileage is unknown.
     *
     * @param  array<int, int>  $mileages  the car's refuel mileages
     */
    public function handle(Car $car, array $mileages): int
    {
        if ($mileages === []) {
            return 0;
        }

        return max(0, max($mileages) - ($car->start_milage ?? min($mileages)));
    }
}
