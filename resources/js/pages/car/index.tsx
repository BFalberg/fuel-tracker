import { Deferred, Head, router } from '@inertiajs/react';
import { useState } from 'react';
import CarCard from '@/components/car-card';
import DeleteConfirmation from '@/components/delete-confirmation';
import Heading from '@/components/heading';
import { Skeleton } from '@/components/ui/skeleton';
import AppLayout from '@/layouts/app-layout';
import { index as carsIndex, destroy as destroyCar } from '@/routes/cars';
import type { BreadcrumbItem, CarListItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Cars',
        href: carsIndex.url(),
    },
];

interface Props {
    cars?: CarListItem[];
}

export default function Cars({ cars }: Props) {
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [selectedCar, setSelectedCar] = useState<CarListItem | null>(null);

    const handleDelete = (car: CarListItem) => {
        setSelectedCar(car);
        setIsDeleteOpen(true);
    };

    const confirmDelete = () => {
        if (selectedCar) {
            router.delete(destroyCar.url(selectedCar.id));
            setIsDeleteOpen(false);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Cars" />
            <Heading level={1} title="Cars" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl">
                <Deferred
                    data="cars"
                    fallback={
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {Array.from({ length: 6 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="rounded-xl border p-4"
                                >
                                    <div className="space-y-3">
                                        <Skeleton className="h-5 w-32" />
                                        <Skeleton className="h-4 w-24" />
                                        <Skeleton className="h-4 w-20" />
                                        <div className="flex gap-2 pt-2">
                                            <Skeleton className="h-8 w-20" />
                                            <Skeleton className="h-8 w-20" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    }
                >
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {(cars ?? []).map((car) => (
                            <CarCard
                                key={car.id}
                                car={car}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                </Deferred>

                {selectedCar && (
                    <DeleteConfirmation
                        open={isDeleteOpen}
                        onOpenChange={setIsDeleteOpen}
                        onConfirm={confirmDelete}
                        title={`Delete ${selectedCar.name}`}
                        description={`Are you sure you want to delete ${selectedCar.name}? This action cannot be undone.`}
                    />
                )}
            </div>
        </AppLayout>
    );
}
