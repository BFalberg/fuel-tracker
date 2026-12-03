import { Head } from '@inertiajs/react';
import Heading from '@/components/heading';
import RefuelForm from '@/components/refuel-form';
import AppLayout from '@/layouts/app-layout';
import { edit as editRefuel, index as refuelsIndex } from '@/routes/refuels';
import type {
    MileageBounds,
    Refuel,
    RefueledAtBounds,
    RefuelFormCar,
    RefuelFormStation,
} from '@/types';

interface RefuelEditProps {
    refuel: Refuel;
    cars: RefuelFormCar[];
    gasStations: RefuelFormStation[];
    mileageBounds: MileageBounds;
    refueledAtBounds: RefueledAtBounds;
}

export default function RefuelEdit({
    refuel,
    cars,
    gasStations,
    mileageBounds,
    refueledAtBounds,
}: RefuelEditProps) {
    const breadcrumbs = [
        { title: 'Refuels', href: refuelsIndex.url() },
        { title: 'Edit Refuel', href: editRefuel.url(refuel.id) },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Refuel" />
            <Heading level={1} title="Edit Refuel" />
            <RefuelForm
                refuel={refuel}
                cars={cars}
                gasStations={gasStations}
                mileageBounds={mileageBounds}
                refueledAtBounds={refueledAtBounds}
                formType="edit"
            />
        </AppLayout>
    );
}
