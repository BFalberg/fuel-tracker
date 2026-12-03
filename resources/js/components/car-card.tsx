import { Link } from '@inertiajs/react';
import { Car, Pencil, Trash2, User } from 'lucide-react';
import ActionSheet from '@/components/action-sheet';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { edit as editCar, show as showCar } from '@/routes/cars';
import type { CarListItem } from '@/types';

interface CarCardProps {
    car: CarListItem;
    onDelete?: (car: CarListItem) => void;
}

export default function CarCard({ car, onDelete }: CarCardProps) {
    const isOwner = car.pivot.role === 'owner';
    const ownerName = car.users[0]?.name ?? '-';
    // Cars with recorded refuels or expenses are kept permanently; the server enforces this too.
    const canDelete = car.can_delete;

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                    <CardTitle>
                        <Link
                            href={showCar(car.id)}
                            className="hover:underline"
                        >
                            {car.name}
                        </Link>
                    </CardTitle>
                    <Badge variant={car.is_electric ? 'secondary' : 'outline'}>
                        {car.is_electric ? 'EV' : 'Fossil'}
                    </Badge>
                    {car.is_archived && (
                        <Badge variant="outline">Archived</Badge>
                    )}
                </div>
                {isOwner && (
                    <ActionSheet
                        title={car.name}
                        items={[
                            {
                                label: 'Edit',
                                icon: Pencil,
                                href: editCar.url(car.id),
                            },
                            {
                                label: 'Delete',
                                icon: Trash2,
                                onSelect: () => onDelete?.(car),
                                disabled: !canDelete,
                                destructive: canDelete,
                                hint: canDelete
                                    ? undefined
                                    : 'This car has refuels or expenses recorded',
                            },
                        ]}
                    />
                )}
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-5 gap-4">
                    <p className="col-span-2 flex items-center gap-2 text-sm text-muted-foreground">
                        <Car className="size-5" />
                        {car.registration_number}
                    </p>
                    <p className="col-span-3 flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="size-5" />
                        {ownerName}
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
