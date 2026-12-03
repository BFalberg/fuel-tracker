import { router } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import { dashboard } from '@/routes';
import type { DashboardCar } from './types';

interface CarSwitcherProps {
    cars: DashboardCar[];
    selectedCarId: number | null;
    selectedFrom: string;
    selectedTo: string;
}

/** Switches the dashboard to another car, keeping the chosen period. */
export default function CarSwitcher({
    cars,
    selectedCarId,
    selectedFrom,
    selectedTo,
}: CarSwitcherProps) {
    if (cars.length <= 1) {
        return null;
    }

    return (
        <div className="flex gap-2 overflow-x-auto pb-0.5">
            {cars.map((car) => (
                <button
                    key={car.id}
                    type="button"
                    onClick={() =>
                        router.get(
                            dashboard.url({
                                query: {
                                    car: car.id,
                                    from: selectedFrom,
                                    to: selectedTo,
                                },
                            }),
                        )
                    }
                    className={cn(
                        'min-h-11 rounded-full px-5 text-sm font-medium whitespace-nowrap transition-colors',
                        car.id === selectedCarId
                            ? 'bg-accent text-primary'
                            : 'bg-primary text-primary-foreground',
                    )}
                >
                    {car.name}
                </button>
            ))}
        </div>
    );
}
