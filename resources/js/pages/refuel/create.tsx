import { Head } from '@inertiajs/react';
import Heading from '@/components/heading';
import RefuelForm from '@/components/refuel-form';
import AppLayout from '@/layouts/app-layout';
import { create as createRefuel } from '@/routes/refuels';
import type { BreadcrumbItem, RefuelFormCar, RefuelFormStation } from '@/types';

interface RefuelCreateProps {
    cars: RefuelFormCar[];
    gasStations: RefuelFormStation[];
}

const title = 'Create Refuel';

const breadcrumbs: BreadcrumbItem[] = [{ title, href: createRefuel.url() }];

export default function RefuelCreate({ cars, gasStations }: RefuelCreateProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={title} />
            <Heading level={1} title={title} />
            <RefuelForm
                cars={cars}
                gasStations={gasStations}
                formType="create"
            />
        </AppLayout>
    );
}
