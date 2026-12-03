import { Form, Head, router } from '@inertiajs/react';
import { Trash2, UserPlus, Users } from 'lucide-react';
import CarForm from '@/components/car-form';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { index as carsIndex, edit as editCar } from '@/routes/cars';
import {
    destroy as destroyCarUser,
    store as storeCarUser,
} from '@/routes/cars/users';
import type { Car, CarUser } from '@/types';

interface CarEditProps {
    car: Car;
    carUsers: CarUser[];
    isOwner: boolean;
}

function AddCoDriverForm({ carId }: { carId: number }) {
    return (
        <Form
            {...storeCarUser.form(carId)}
            resetOnSuccess
            className="flex gap-2"
        >
            {({ errors, processing }) => (
                <>
                    <div className="flex-1">
                        <Input
                            type="email"
                            name="email"
                            placeholder="Email address"
                            required
                        />
                        <InputError message={errors.email} className="mt-1" />
                    </div>
                    <Button type="submit" disabled={processing}>
                        <UserPlus className="mr-2 h-4 w-4" />
                        Add
                    </Button>
                </>
            )}
        </Form>
    );
}

export default function CarEdit({ car, carUsers, isOwner }: CarEditProps) {
    const breadcrumbs = [
        { title: 'Cars', href: carsIndex.url() },
        { title: 'Edit Car', href: editCar.url(car.id) },
    ];

    function handleRemoveUser(userId: number) {
        router.delete(destroyCarUser.url({ car: car.id, user: userId }));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Car" />
            <Heading level={1} title="Edit Car" />
            <CarForm formType="edit" car={car} />

            {isOwner && (
                <Card className="mt-6">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Users className="h-4 w-4" />
                            Users
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="divide-y">
                            {carUsers.map((user) => (
                                <div
                                    key={user.id}
                                    className="flex items-center justify-between py-3"
                                >
                                    <div>
                                        <p className="text-sm font-medium">
                                            {user.name}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {user.email}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Badge
                                            variant={
                                                user.role === 'owner'
                                                    ? 'default'
                                                    : 'secondary'
                                            }
                                        >
                                            {user.role === 'owner'
                                                ? 'Owner'
                                                : 'Co-driver'}
                                        </Badge>
                                        {user.role === 'co_driver' && (
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() =>
                                                    handleRemoveUser(user.id)
                                                }
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <AddCoDriverForm carId={car.id} />
                    </CardContent>
                </Card>
            )}
        </AppLayout>
    );
}
