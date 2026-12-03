<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\GasStation;
use App\Models\Refuel;
use Illuminate\Support\Facades\DB;

final readonly class UpdateRefuel
{
    /**
     * The refuel's car is never taken from the payload — a refuel cannot move
     * between cars, so the existing relationship is authoritative.
     *
     * @param  array<string, mixed>  $attributes
     */
    public function handle(Refuel $refuel, array $attributes): Refuel
    {
        $newStationName = $attributes['new_gas_station_name'] ?? null;
        $newStationAddress = $attributes['new_gas_station_address'] ?? null;

        $attributes['type'] = $refuel->car->refuelType();

        unset($attributes['new_gas_station_name'], $attributes['new_gas_station_address']);

        return DB::transaction(function () use ($refuel, $attributes, $newStationName, $newStationAddress): Refuel {
            if (! empty($newStationName)) {
                $attributes['gas_station_id'] = GasStation::query()->create([
                    'name' => $newStationName,
                    'address' => $newStationAddress ?? 'Unknown',
                ])->id;
            }

            $refuel->update($attributes);

            return $refuel;
        });
    }
}
