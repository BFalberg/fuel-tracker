<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Car;
use App\Models\CarExpense;
use Illuminate\Database\Eloquent\Collection;

final readonly class ListCarExpenses
{
    /**
     * The car's expenses, newest invoice first.
     *
     * @return Collection<int, CarExpense>
     */
    public function handle(Car $car): Collection
    {
        return $car->carExpenses()->latest('invoice_date')->latest('id')->get();
    }
}
