import { Head } from '@inertiajs/react';
import CarForm from '@/components/car-form';
import Heading from '@/components/heading';
import AppLayout from '@/layouts/app-layout';
import { create as createCar } from '@/routes/cars';
import { type BreadcrumbItem } from '@/types';

const title = 'Create Car';

const breadcrumbs: BreadcrumbItem[] = [{ title, href: createCar.url() }];

export default function CarCreate() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={title} />
            <Heading level={1} title={title} />
            <CarForm formType="create" />
        </AppLayout>
    );
}
