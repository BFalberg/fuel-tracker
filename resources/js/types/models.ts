/**
 * The shapes the backend sends to the pages. Decimal columns are cast with
 * `decimal:N`, so Laravel serializes them as strings, and dates arrive as
 * ISO strings.
 */

export type CarRole = 'owner' | 'co_driver';

export type RefuelType = 'fossil' | 'charge';

export type Car = {
    id: number;
    name: string;
    registration_number: string;
    is_electric: boolean;
    start_milage: number | null;
    purchase_price: string | null;
    sale_price: string | null;
    archived_at: string | null;
    created_at: string;
    updated_at: string;
};

export type CarOwner = {
    id: number;
    name: string;
};

/** A car with its owner loaded, as the car page shows it. */
export type CarWithOwners = Car & {
    users: CarOwner[];
};

/** A car on the cars index, with the signed-in user's role on it. */
export type CarListItem = Pick<
    Car,
    'id' | 'name' | 'registration_number' | 'is_electric'
> & {
    is_archived: boolean;
    users: CarOwner[];
    pivot: { role: CarRole };
    can_delete: boolean;
};

/** A member of a car, as the car edit page lists them. */
export type CarUser = {
    id: number;
    name: string;
    email: string;
    role: CarRole;
};

export type CarExpense = {
    id: number;
    car_id: number;
    expense_type: string;
    amount: string;
    description: string | null;
    vendor: string | null;
    invoice_date: string | null;
    created_at: string;
    updated_at: string;
};

export type GasStation = {
    id: number;
    name: string;
    address: string;
    latitude: string | null;
    longitude: string | null;
    created_at: string;
    updated_at: string;
};

/** A gas station on the gas stations index. */
export type GasStationListItem = Pick<GasStation, 'id' | 'name' | 'address'> & {
    refuels_count: number;
    can_manage: boolean;
};

export type Refuel = {
    id: number;
    car_id: number;
    gas_station_id: number | null;
    type: RefuelType;
    liters_refueled: string;
    total_price: string;
    mileage: number;
    refueled_at: string;
    created_at: string;
    updated_at: string;
    car?: Car;
    gas_station?: GasStation | null;
};

/** A car offered on the refuel form; a new refuel also gets its last reading. */
export type RefuelFormCar = Pick<Car, 'id' | 'name' | 'is_electric'> & {
    last_mileage?: number | null;
};

/** A station offered on the refuel form; a new refuel also gets its position. */
export type RefuelFormStation = Pick<GasStation, 'id' | 'name'> &
    Partial<Pick<GasStation, 'latitude' | 'longitude'>>;

export type MileageBounds = {
    min: number | null;
    max: number | null;
};

export type RefueledAtBounds = {
    min: string | null;
    max: string | null;
};
