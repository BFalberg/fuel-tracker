<?php

declare(strict_types=1);

use App\Actions\ListCarExpenses;
use App\Models\Car;
use App\Models\CarExpense;

it('lists the expenses of the car, newest invoice first', function (): void {
    $car = Car::factory()->create();
    $older = CarExpense::factory()->forCar($car)->create(['invoice_date' => '2026-01-01']);
    $newer = CarExpense::factory()->forCar($car)->create(['invoice_date' => '2026-03-01']);
    CarExpense::factory()->create();

    expect(resolve(ListCarExpenses::class)->handle($car)->pluck('id')->all())->toBe([$newer->id, $older->id]);
});
