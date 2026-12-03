<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Car;
use Illuminate\Validation\ValidationException;

final readonly class DeleteCar
{
    /**
     * A car's refuel and expense history is not disposable. Deleting is only
     * possible for cars that never got used; anything else must be kept.
     *
     * @throws ValidationException
     */
    public function handle(Car $car): void
    {
        if ($car->hasHistory()) {
            throw ValidationException::withMessages([
                'car' => 'This car has refuels or expenses recorded and cannot be deleted.',
            ]);
        }

        $car->delete();
    }
}
