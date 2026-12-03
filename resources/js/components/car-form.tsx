import { Form } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { store as storeCar, update as updateCar } from '@/routes/cars';
import type { Car } from '@/types';

interface CarFormProps {
    formType: 'create' | 'edit';
    car?: Car;
}

export default function CarForm({ formType, car }: CarFormProps) {
    const isEditing = formType === 'edit' && car !== undefined;
    const action = isEditing ? updateCar.form(car.id) : storeCar.form();

    /**
     * An unchecked checkbox is left out of the submitted fields, so both
     * flags are sent as explicit booleans.
     */
    const transform = (data: Record<string, unknown>) => ({
        ...data,
        is_electric: Boolean(data.is_electric),
        ...(isEditing ? { is_archived: Boolean(data.is_archived) } : {}),
    });

    return (
        <Card>
            <Form
                {...action}
                transform={transform}
                className="flex flex-col gap-6 px-4"
            >
                {({ errors, processing }) => (
                    <>
                        <div className="grid gap-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                name="name"
                                type="text"
                                required
                                autoFocus
                                autoComplete="off"
                                defaultValue={car?.name ?? ''}
                                placeholder="Car name"
                            />
                            <InputError message={errors.name} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="registration_number">
                                Registration Number
                            </Label>
                            <Input
                                id="registration_number"
                                name="registration_number"
                                type="text"
                                required
                                autoComplete="off"
                                defaultValue={car?.registration_number ?? ''}
                                placeholder="ABC123"
                            />
                            <InputError message={errors.registration_number} />
                        </div>
                        <div className="flex items-center gap-3">
                            <Checkbox
                                id="is_electric"
                                name="is_electric"
                                value="1"
                                defaultChecked={car?.is_electric ?? false}
                            />
                            <Label htmlFor="is_electric">
                                Electric vehicle (EV)
                            </Label>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="start_milage">Start Milage</Label>
                            <Input
                                id="start_milage"
                                name="start_milage"
                                type="number"
                                autoComplete="off"
                                defaultValue={car?.start_milage ?? ''}
                                placeholder="0"
                            />
                            <InputError message={errors.start_milage} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="purchase_price">
                                Purchase Price
                            </Label>
                            <Input
                                id="purchase_price"
                                name="purchase_price"
                                type="number"
                                autoComplete="off"
                                defaultValue={car?.purchase_price ?? ''}
                                placeholder="0"
                            />
                            <InputError message={errors.purchase_price} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="sale_price">Sale Price</Label>
                            <Input
                                id="sale_price"
                                name="sale_price"
                                type="number"
                                autoComplete="off"
                                defaultValue={car?.sale_price ?? ''}
                                placeholder="0"
                            />
                            <InputError message={errors.sale_price} />
                        </div>
                        {isEditing && (
                            <div className="grid gap-2">
                                <div className="flex items-center gap-3">
                                    <Checkbox
                                        id="is_archived"
                                        name="is_archived"
                                        value="1"
                                        defaultChecked={
                                            car.archived_at !== null
                                        }
                                    />
                                    <Label htmlFor="is_archived">
                                        Archived
                                    </Label>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Archived cars keep their history but are
                                    hidden when logging refuels and on the
                                    dashboard.
                                </p>
                                <InputError message={errors.is_archived} />
                            </div>
                        )}
                        <div className="flex flex-col gap-2">
                            <Button
                                className="w-full"
                                type="submit"
                                disabled={processing}
                            >
                                {isEditing ? 'Update Car' : 'Create Car'}
                            </Button>
                        </div>
                    </>
                )}
            </Form>
        </Card>
    );
}
