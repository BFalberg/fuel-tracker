<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Car;
use App\Models\Refuel;

final readonly class GetRefuelNeighbours
{
    /**
     * The refuels on either side of a refuel in its car's odometer series,
     * anchored on the mileage currently stored — never on a submitted value.
     * This is what lets a refuel be corrected inside the slot it already
     * occupies without ever being dragged past a sibling.
     *
     * Without a refuel, the neighbours are those of a new refuel, which always
     * appends to the end of the series: the previous one is the refuel with
     * the highest mileage, and there is no next one.
     *
     * Either neighbour is null at the start or end of the series.
     *
     * @return array{previous: Refuel|null, next: Refuel|null}
     */
    public function handle(Car $car, ?Refuel $refuel = null): array
    {
        if (! $refuel instanceof Refuel) {
            return [
                'previous' => $car->refuels()->orderByDesc('mileage')->first(['id', 'mileage', 'refueled_at']),
                'next' => null,
            ];
        }

        return [
            'previous' => $car->refuels()
                ->whereKeyNot($refuel->getKey())
                ->where('mileage', '<', $refuel->mileage)
                ->orderByDesc('mileage')
                ->first(['id', 'mileage', 'refueled_at']),
            'next' => $car->refuels()
                ->whereKeyNot($refuel->getKey())
                ->where('mileage', '>', $refuel->mileage)
                ->orderBy('mileage')
                ->first(['id', 'mileage', 'refueled_at']),
        ];
    }
}
