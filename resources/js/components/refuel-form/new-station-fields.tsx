import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface NewStationFieldsProps {
    name: string;
    address: string;
    nameError?: string;
    addressError?: string;
    isElectric: boolean;
    onNameChange: (name: string) => void;
    onAddressChange: (address: string) => void;
    onUseCurrentLocation: () => void;
}

/** Names a station that is not listed yet; the server creates it with the refuel. */
export default function NewStationFields({
    name,
    address,
    nameError,
    addressError,
    isElectric,
    onNameChange,
    onAddressChange,
    onUseCurrentLocation,
}: NewStationFieldsProps) {
    return (
        <div className="rounded-md border p-3">
            <div className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                New station
            </div>
            <div className="mt-3 grid gap-3">
                <div className="grid gap-2">
                    <Label htmlFor="new_gas_station_name">Station name</Label>
                    <Input
                        id="new_gas_station_name"
                        type="text"
                        autoComplete="off"
                        value={name}
                        onChange={(e) => onNameChange(e.target.value)}
                        placeholder={
                            isElectric
                                ? 'Charging station name'
                                : 'Gas station name'
                        }
                    />
                    <InputError message={nameError} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="new_gas_station_address">Address</Label>
                    <Input
                        id="new_gas_station_address"
                        type="text"
                        autoComplete="off"
                        value={address}
                        onChange={(e) => onAddressChange(e.target.value)}
                        placeholder="Street, city"
                    />
                    <InputError message={addressError} />
                </div>
                <Button
                    type="button"
                    variant="outline"
                    onClick={onUseCurrentLocation}
                >
                    Use current location
                </Button>
            </div>
        </div>
    );
}
