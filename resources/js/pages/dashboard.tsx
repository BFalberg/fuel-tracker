import { Deferred, Head, Link } from '@inertiajs/react';
import CarSwitcher from '@/components/dashboard/car-switcher';
import DashboardSkeleton from '@/components/dashboard/dashboard-skeleton';
import PeriodPicker from '@/components/dashboard/period-picker';
import StatCards from '@/components/dashboard/stat-cards';
import TrendChart from '@/components/dashboard/trend-chart';
import type {
    DashboardCar,
    DashboardStats,
} from '@/components/dashboard/types';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { create as createCar } from '@/routes/cars';
import type { BreadcrumbItem } from '@/types';

interface Props {
    cars: DashboardCar[];
    selectedCarId: number | null;
    selectedFrom: string;
    selectedTo: string;
    stats?: DashboardStats;
    message?: string;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: dashboard.url() },
];

export default function Dashboard({
    cars,
    selectedCarId,
    selectedFrom,
    selectedTo,
    stats,
    message,
}: Props) {
    if (message) {
        return (
            <AppLayout breadcrumbs={breadcrumbs}>
                <Head title="Dashboard" />
                <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                    <p className="text-muted-foreground">{message}</p>
                    <Button asChild>
                        <Link href={createCar()}>Add a car</Link>
                    </Button>
                </div>
            </AppLayout>
        );
    }

    const energyUnit = stats?.isElectric ? 'kWh' : 'L';

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex flex-col gap-4">
                <CarSwitcher
                    cars={cars}
                    selectedCarId={selectedCarId}
                    selectedFrom={selectedFrom}
                    selectedTo={selectedTo}
                />

                <Deferred data="stats" fallback={<DashboardSkeleton />}>
                    {stats && (
                        <div className="flex flex-col gap-4">
                            <PeriodPicker
                                key={`${selectedFrom}:${selectedTo}`}
                                selectedCarId={selectedCarId}
                                selectedFrom={selectedFrom}
                                selectedTo={selectedTo}
                            />
                            <TrendChart
                                monthlyTrends={stats.stats.monthlyTrends}
                                energyUnit={energyUnit}
                            />
                            <StatCards
                                stats={stats.stats}
                                energyUnit={energyUnit}
                            />
                        </div>
                    )}
                </Deferred>
            </div>
        </AppLayout>
    );
}
