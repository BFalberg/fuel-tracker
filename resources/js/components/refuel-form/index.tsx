import { useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    NativeSelect,
    NativeSelectOption,
} from '@/components/ui/native-select';
import type {
    MileageBounds,
    Refuel,
    RefueledAtBounds,
    RefuelFormCar,
    RefuelFormStation,
} from '@/types';
import {
    describeMileageBounds,
    describeRefueledAtBounds,
    toLocalInputValue,
} from './bounds';
import NewStationFields from './new-station-fields';
import { useRefuelForm } from './use-refuel-form';

interface RefuelFormProps {
    refuel?: Refuel;
    cars: RefuelFormCar[];
    gasStations: RefuelFormStation[];
    mileageBounds?: MileageBounds;
    refueledAtBounds?: RefueledAtBounds;
    formType: 'create' | 'edit';
}

function FieldHint({ children }: { children: string | null }) {
    return children ? (
        <p className="text-xs text-muted-foreground">{children}</p>
    ) : null;
}

export default function RefuelForm({
    refuel,
    cars,
    gasStations,
    mileageBounds,
    refueledAtBounds,
    formType,
}: RefuelFormProps) {
    const isEditing = formType === 'edit';
    const [showNewStation, setShowNewStation] = useState(false);
    const {
        data,
        setData,
        processing,
        errors,
        fillAddressFromLocation,
        submit,
    } = useRefuelForm({ refuel, cars, gasStations, isEditing });

    const selectedCar = cars.find((car) => car.id.toString() === data.car_id);
    const isElectric = selectedCar?.is_electric ?? false;

    const shouldShowNewStation =
        showNewStation ||
        Boolean(data.new_gas_station_name || data.new_gas_station_address);

    const previousMileage =
        mileageBounds?.min ?? selectedCar?.last_mileage ?? null;
    const nextMileage = mileageBounds?.max ?? null;
    const previousRefueledAt = refueledAtBounds?.min ?? null;
    const nextRefueledAt = refueledAtBounds?.max ?? null;

    const priceField = (
        <div className="grid gap-2">
            <Label htmlFor="total_price">Total Price</Label>
            <Input
                id="total_price"
                type="number"
                required
                inputMode="decimal"
                step="0.01"
                autoComplete="off"
                value={data.total_price}
                onChange={(e) => setData('total_price', e.target.value)}
                placeholder="Total price"
            />
            <InputError message={errors.total_price} />
        </div>
    );

    return (
        <Card>
            <div className="px-4">
                <form onSubmit={submit} className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="car_id">Car</Label>
                        <NativeSelect
                            id="car_id"
                            value={data.car_id}
                            onChange={(e) => setData('car_id', e.target.value)}
                            disabled={isEditing}
                        >
                            <NativeSelectOption value="">
                                Select car
                            </NativeSelectOption>
                            {cars.map((car) => (
                                <NativeSelectOption
                                    key={car.id}
                                    value={car.id.toString()}
                                >
                                    {car.name}
                                </NativeSelectOption>
                            ))}
                        </NativeSelect>
                        {isEditing && (
                            <FieldHint>
                                A refuel cannot be moved to another car. Delete
                                it and log it again on the correct car.
                            </FieldHint>
                        )}
                        <InputError message={errors.car_id} />
                    </div>
                    {!isElectric && priceField}
                    <div className="grid gap-2">
                        <Label htmlFor="liters_refueled">
                            {isElectric ? 'kWh Charged' : 'Liters Refueled'}
                        </Label>
                        <Input
                            id="liters_refueled"
                            type="number"
                            required
                            inputMode="decimal"
                            step="0.01"
                            autoComplete="off"
                            value={data.liters_refueled}
                            onChange={(e) =>
                                setData('liters_refueled', e.target.value)
                            }
                            placeholder={
                                isElectric ? 'kWh charged' : 'Liters refueled'
                            }
                        />
                        <InputError message={errors.liters_refueled} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="mileage">Mileage</Label>
                        <Input
                            id="mileage"
                            type="number"
                            required
                            inputMode="decimal"
                            autoComplete="off"
                            min={
                                previousMileage !== null
                                    ? previousMileage + 1
                                    : 0
                            }
                            max={
                                nextMileage !== null
                                    ? nextMileage - 1
                                    : undefined
                            }
                            value={data.mileage}
                            onChange={(e) => setData('mileage', e.target.value)}
                            placeholder="Mileage"
                        />
                        <FieldHint>
                            {describeMileageBounds(
                                previousMileage,
                                nextMileage,
                                isEditing,
                            )}
                        </FieldHint>
                        <InputError message={errors.mileage} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="refueled_at">Date</Label>
                        <Input
                            id="refueled_at"
                            type="datetime-local"
                            required
                            value={
                                data.refueled_at
                                    ? toLocalInputValue(data.refueled_at)
                                    : ''
                            }
                            min={
                                previousRefueledAt !== null
                                    ? toLocalInputValue(previousRefueledAt)
                                    : undefined
                            }
                            max={
                                nextRefueledAt !== null
                                    ? toLocalInputValue(nextRefueledAt)
                                    : undefined
                            }
                            onChange={(e) =>
                                setData(
                                    'refueled_at',
                                    e.target.value
                                        ? new Date(e.target.value).toISOString()
                                        : '',
                                )
                            }
                        />
                        <FieldHint>
                            {describeRefueledAtBounds(
                                previousRefueledAt,
                                nextRefueledAt,
                            )}
                        </FieldHint>
                        <InputError message={errors.refueled_at} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="gas_station_id">Station</Label>
                        <NativeSelect
                            id="gas_station_id"
                            value={data.gas_station_id}
                            onChange={(e) =>
                                setData('gas_station_id', e.target.value)
                            }
                        >
                            <NativeSelectOption value="">
                                Select station
                            </NativeSelectOption>
                            {gasStations.map((station) => (
                                <NativeSelectOption
                                    key={station.id}
                                    value={station.id.toString()}
                                >
                                    {station.name}
                                </NativeSelectOption>
                            ))}
                        </NativeSelect>
                        <InputError message={errors.gas_station_id} />
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="text-sm text-muted-foreground">
                            Need a new station?
                        </div>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() =>
                                setShowNewStation((current) => !current)
                            }
                        >
                            {shouldShowNewStation
                                ? 'Hide new station'
                                : 'Add new station'}
                        </Button>
                    </div>
                    {shouldShowNewStation && (
                        <NewStationFields
                            name={data.new_gas_station_name}
                            address={data.new_gas_station_address}
                            nameError={errors.new_gas_station_name}
                            addressError={errors.new_gas_station_address}
                            isElectric={isElectric}
                            onNameChange={(name) =>
                                setData('new_gas_station_name', name)
                            }
                            onAddressChange={(address) =>
                                setData('new_gas_station_address', address)
                            }
                            onUseCurrentLocation={fillAddressFromLocation}
                        />
                    )}
                    {isElectric && priceField}
                    <div className="flex flex-col gap-2">
                        <Button
                            className="w-full"
                            type="submit"
                            disabled={processing}
                        >
                            {isEditing ? 'Update' : 'Create'}
                        </Button>
                    </div>
                </form>
            </div>
        </Card>
    );
}
