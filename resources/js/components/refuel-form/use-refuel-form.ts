import { useForm } from '@inertiajs/react';
import type React from 'react';
import { useEffect, useEffectEvent, useState } from 'react';
import { nearestStation } from '@/lib/nearest-station';
import { reverseGeocode } from '@/lib/reverse-geocode';
import { store as storeRefuel, update as updateRefuel } from '@/routes/refuels';
import type { Refuel, RefuelFormCar, RefuelFormStation } from '@/types';

/** Close enough to be standing at the station, allowing for GPS drift. */
const stationRadiusMeters = 300;

/** A fix less precise than this could place a station on the wrong street. */
const maxAccuracyMeters = 100;

interface UseRefuelFormOptions {
    refuel?: Refuel;
    cars: RefuelFormCar[];
    gasStations: RefuelFormStation[];
    isEditing: boolean;
}

/**
 * The refuel form's state. A new refuel is located once when the form opens,
 * which preselects the station the user is standing at and lets the server
 * place that station on the map.
 */
export function useRefuelForm({
    refuel,
    cars,
    gasStations,
    isEditing,
}: UseRefuelFormOptions) {
    const [now] = useState(() => new Date().toISOString());

    // The server lists the most recently refuelled active car first.
    const defaultCar = isEditing ? undefined : cars[0];

    const form = useForm({
        car_id: refuel?.car_id.toString() ?? defaultCar?.id.toString() ?? '',
        gas_station_id: refuel?.gas_station_id?.toString() ?? '',
        liters_refueled: refuel?.liters_refueled ?? '',
        // Most charges are covered by a subscription, so they cost nothing.
        total_price:
            refuel?.total_price ?? (defaultCar?.is_electric ? '0' : ''),
        mileage: refuel?.mileage ?? '',
        refueled_at: refuel?.refueled_at ?? now,
        new_gas_station_name: '',
        new_gas_station_address: '',
        latitude: null as number | null,
        longitude: null as number | null,
    });
    const { data, setData, post, put } = form;

    const applyOpeningPosition = useEffectEvent(
        (coords: GeolocationCoordinates) => {
            if (coords.accuracy > maxAccuracyMeters) {
                return;
            }

            const position = {
                latitude: coords.latitude,
                longitude: coords.longitude,
            };
            const station = nearestStation(
                gasStations,
                position,
                stationRadiusMeters,
            );

            setData((current) => ({
                ...current,
                ...position,
                ...(station && current.gas_station_id === ''
                    ? { gas_station_id: station.id.toString() }
                    : {}),
            }));
        },
    );

    // Locate once when a new refuel opens; re-running would prompt again.
    useEffect(() => {
        if (isEditing || !navigator.geolocation) {
            return;
        }

        navigator.geolocation.getCurrentPosition(
            ({ coords }) => applyOpeningPosition(coords),
            () => {
                // Without a position the station is picked by hand.
            },
            { enableHighAccuracy: true, timeout: 10_000 },
        );
    }, [isEditing]);

    const fillAddress = async (latitude: number, longitude: number) => {
        const address = await reverseGeocode(latitude, longitude);

        if (address) {
            setData('new_gas_station_address', address);
        }
    };

    // Reuse the position found when the form opened, so the user is not asked twice.
    const fillAddressFromLocation = () => {
        if (data.latitude !== null && data.longitude !== null) {
            void fillAddress(data.latitude, data.longitude);

            return;
        }

        navigator.geolocation?.getCurrentPosition(
            ({ coords }) => {
                setData((current) => ({
                    ...current,
                    latitude: coords.latitude,
                    longitude: coords.longitude,
                }));
                void fillAddress(coords.latitude, coords.longitude);
            },
            () => {
                // Without a position the address is typed by hand.
            },
        );
    };

    const submit = (event: React.FormEvent) => {
        event.preventDefault();

        if (isEditing && refuel) {
            put(updateRefuel.url(refuel.id));
        } else {
            post(storeRefuel.url());
        }
    };

    return { ...form, fillAddressFromLocation, submit };
}
