<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\CreateCarUser;
use App\Actions\DeleteCarUser;
use App\Http\Requests\CreateCarUserRequest;
use App\Models\Car;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\RedirectResponse;

final readonly class CarUserController
{
    public function store(CreateCarUserRequest $request, Car $car, CreateCarUser $action): RedirectResponse
    {
        $action->handle($car, $request->string('email')->value());

        return back()->with('success', 'Co-driver added successfully.');
    }

    public function destroy(Car $car, User $user, #[CurrentUser] User $currentUser, DeleteCarUser $action): RedirectResponse
    {
        if ($user->is($currentUser)) {
            return back()->withErrors(['user' => 'You cannot remove yourself from the car.']);
        }

        $action->handle($car, $user);

        return back()->with('success', 'Co-driver removed successfully.');
    }
}
