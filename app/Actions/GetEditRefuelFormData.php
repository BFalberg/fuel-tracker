<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Car;
use App\Models\GasStation;
use App\Models\Refuel;
use App\Models\User;
use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Collection;

final readonly class GetEditRefuelFormData
{
    public function __construct(private GetRefuelNeighbours $getRefuelNeighbours) {}

    /**
     * The edit form offers every car of the user and bounds the refuel's
     * mileage and date by its neighbours in the car's odometer series.
     * Either bound is null when the refuel is the first or last of the series.
     *
     * @return array{
     *     cars: Collection<int, Car>,
     *     gasStations: Collection<int, GasStation>,
     *     mileageBounds: array{min: int|null, max: int|null},
     *     refueledAtBounds: array{min: CarbonInterface|null, max: CarbonInterface|null},
     * }
     */
    public function handle(User $user, Refuel $refuel): array
    {
        ['previous' => $previous, 'next' => $next] = $this->getRefuelNeighbours->handle($refuel->car, $refuel);

        return [
            'cars' => $user->cars()->select(['cars.id', 'cars.name', 'cars.is_electric'])->get(),
            'gasStations' => GasStation::query()->select(['id', 'name'])->get(),
            'mileageBounds' => ['min' => $previous?->mileage, 'max' => $next?->mileage],
            'refueledAtBounds' => ['min' => $previous?->refueled_at, 'max' => $next?->refueled_at],
        ];
    }
}
