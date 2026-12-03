<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\BuildCarCosts;
use App\Actions\CreateCar;
use App\Actions\DeleteCar;
use App\Actions\ListCarExpenses;
use App\Actions\ListCars;
use App\Actions\ListCarUsers;
use App\Actions\ShowCar;
use App\Actions\UpdateCar;
use App\Http\Requests\CreateCarRequest;
use App\Http\Requests\UpdateCarRequest;
use App\Models\Car;
use App\Models\CarExpense;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Database\Eloquent\Collection as EloquentCollection;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Collection;
use Inertia\Inertia;
use Inertia\Response;

final readonly class CarController
{
    public function index(#[CurrentUser] User $user, ListCars $action): Response
    {
        return Inertia::render('car/index', [
            'cars' => Inertia::defer(fn (): Collection => $action->handle($user)),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('car/create');
    }

    public function store(CreateCarRequest $request, #[CurrentUser] User $user, CreateCar $action): RedirectResponse
    {
        $action->handle($user, $request->validated());

        return to_route('cars.index')->with('success', 'Car created successfully');
    }

    public function show(Car $car, ShowCar $showCar, ListCarExpenses $listCarExpenses, BuildCarCosts $buildCarCosts): Response
    {
        /**
         * Both deferred props are resolved in the same request, so the costs
         * reuse the expenses the list already loaded.
         *
         * @var EloquentCollection<int, CarExpense>|null $expenses
         */
        $expenses = null;
        $resolveExpenses = function () use (&$expenses, $listCarExpenses, $car): EloquentCollection {
            return $expenses ??= $listCarExpenses->handle($car);
        };

        return Inertia::render('car/show', [
            'car' => $showCar->handle($car),
            'expenses' => Inertia::defer(fn (): EloquentCollection => $resolveExpenses()),
            'costs' => Inertia::defer(fn (): array => $buildCarCosts->handle($car, $resolveExpenses())),
        ]);
    }

    public function edit(#[CurrentUser] User $user, Car $car, ListCarUsers $listCarUsers): Response
    {
        return Inertia::render('car/edit', [
            'car' => $car,
            'carUsers' => $listCarUsers->handle($car),
            'isOwner' => $user->can('manageUsers', $car),
        ]);
    }

    public function update(UpdateCarRequest $request, Car $car, UpdateCar $action): RedirectResponse
    {
        $action->handle($car, $request->validated());

        return to_route('cars.index')->with('success', 'Car updated successfully');
    }

    public function destroy(Car $car, DeleteCar $action): RedirectResponse
    {
        $action->handle($car);

        return back()->with('success', 'Car deleted successfully');
    }
}
