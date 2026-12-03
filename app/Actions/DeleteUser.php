<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Car;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

final readonly class DeleteUser
{
    /**
     * Delete the user together with every car they own alone and that car's
     * history. A car the user shares with other drivers would leave them
     * without their car, so the deletion is refused until it is handed over.
     *
     * @throws ValidationException
     */
    public function handle(User $user): void
    {
        $sharedCars = $user->ownedCars()
            ->whereHas('users', fn (Builder $query): Builder => $query->whereKeyNot($user->id))
            ->get();

        throw_if($sharedCars->isNotEmpty(), ValidationException::withMessages([
            'account' => __('Remove the co-drivers from :cars or hand them over to another driver before deleting your account.', [
                'cars' => $sharedCars->map(fn (Car $car): string => $car->name)->join(', ', ' and '),
            ]),
        ]));

        DB::transaction(function () use ($user): void {
            $user->ownedCars()->each(function (Car $car): void {
                $car->refuels()->delete();
                $car->carExpenses()->delete();
                $car->users()->detach();
                $car->delete();
            });

            $user->cars()->detach();
            $user->delete();
        });
    }
}
