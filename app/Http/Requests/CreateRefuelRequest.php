<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Models\Car;
use App\Models\GasStation;
use App\Models\User;
use App\Rules\MileageFitsCarSeries;
use App\Rules\RefueledAtFitsCarSeries;
use Closure;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

final class CreateRefuelRequest extends FormRequest
{
    private ?Car $car = null;

    private bool $carIsResolved = false;

    /**
     * The car is only known from the payload, so the policy check runs here
     * and not in a route middleware. A missing or unknown car passes, so
     * validation reports it as an invalid field rather than a missing page.
     */
    public function authorize(): bool
    {
        $user = $this->user();
        assert($user instanceof User);

        $car = $this->findCar();

        return ! $car instanceof Car || $user->can('view', $car);
    }

    /**
     * @return array<string, array<mixed>>
     */
    public function rules(): array
    {
        $car = $this->findCar();

        return [
            'car_id' => [
                'required',
                'integer',
                Rule::exists(Car::class, 'id'),
                /** An archived car is no longer driven, so it gets no new refuels. */
                function (string $attribute, mixed $value, Closure $fail) use ($car): void {
                    if ($car?->isArchived()) {
                        $fail('Refuels cannot be added to an archived car.');
                    }
                },
            ],
            'gas_station_id' => ['nullable', Rule::exists(GasStation::class, 'id')],
            'new_gas_station_name' => ['nullable', 'string', 'max:255'],
            'new_gas_station_address' => ['nullable', 'string', 'max:255'],
            'latitude' => ['nullable', 'required_with:longitude', 'numeric', 'between:-90,90'],
            'longitude' => ['nullable', 'required_with:latitude', 'numeric', 'between:-180,180'],
            'liters_refueled' => ['required', 'numeric', 'gt:0'],
            'total_price' => ['required', 'numeric', 'min:0'],
            'mileage' => ['required', 'integer', 'min:0', ...($car instanceof Car ? [MileageFitsCarSeries::whenCreating($car)] : [])],
            'refueled_at' => ['required', 'date', ...($car instanceof Car ? [RefueledAtFitsCarSeries::whenCreating($car)] : [])],
        ];
    }

    /**
     * The car the refuel is logged on. Only call this after validation passed.
     */
    public function car(): Car
    {
        $car = $this->findCar();
        assert($car instanceof Car);

        return $car;
    }

    /**
     * The car is looked up once and shared by authorization, the rules and the controller.
     */
    private function findCar(): ?Car
    {
        if (! $this->carIsResolved) {
            $this->car = $this->filled('car_id') ? Car::query()->find($this->integer('car_id')) : null;
            $this->carIsResolved = true;
        }

        return $this->car;
    }
}
