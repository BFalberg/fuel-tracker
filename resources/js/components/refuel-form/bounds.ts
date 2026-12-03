const formatMileage = (value: number) => value.toLocaleString('da-DK');

const formatRefueledAt = (iso: string) =>
    new Date(iso).toLocaleString('da-DK', {
        dateStyle: 'medium',
        timeStyle: 'short',
    });

/**
 * The form keeps the date as a UTC ISO string; the datetime-local input
 * shows and edits it in the browser's own time zone.
 */
export const toLocalInputValue = (iso: string) => {
    const date = new Date(iso);
    const pad = (value: number) => value.toString().padStart(2, '0');

    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

/**
 * Explains the odometer range a refuel must fall in, given the readings of
 * the refuels on either side of it.
 */
export function describeMileageBounds(
    previous: number | null,
    next: number | null,
    isEditing: boolean,
): string | null {
    if (previous !== null && next !== null) {
        return `Must be above ${formatMileage(previous)} km and below ${formatMileage(next)} km — the surrounding refuels.`;
    }

    if (previous !== null && !isEditing) {
        return `Last reading: ${formatMileage(previous)} km.`;
    }

    if (previous !== null) {
        return `Must be above ${formatMileage(previous)} km — the previous refuel.`;
    }

    if (next !== null) {
        return `Must be below ${formatMileage(next)} km — the next refuel.`;
    }

    return null;
}

/**
 * Explains the date range a refuel must fall in, given the dates of the
 * refuels on either side of it.
 */
export function describeRefueledAtBounds(
    previous: string | null,
    next: string | null,
): string | null {
    if (previous !== null && next !== null) {
        return `Must be between ${formatRefueledAt(previous)} and ${formatRefueledAt(next)} — the surrounding refuels.`;
    }

    if (previous !== null) {
        return `Must be on or after ${formatRefueledAt(previous)} — the previous refuel.`;
    }

    if (next !== null) {
        return `Must be on or before ${formatRefueledAt(next)} — the next refuel.`;
    }

    return null;
}
