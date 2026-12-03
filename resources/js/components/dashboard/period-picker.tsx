import { router } from '@inertiajs/react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { MonthPicker } from '@/components/ui/month-picker';
import { dashboard } from '@/routes';

interface PeriodPickerProps {
    selectedCarId: number | null;
    selectedFrom: string;
    selectedTo: string;
}

/**
 * Picks the months the chart covers. The months are only sent once applied;
 * give the picker a `key` of the server's period so it resets when that changes.
 */
export default function PeriodPicker({
    selectedCarId,
    selectedFrom,
    selectedTo,
}: PeriodPickerProps) {
    const [from, setFrom] = useState(selectedFrom);
    const [to, setTo] = useState(selectedTo);
    const [currentMonth] = useState(() => new Date().toISOString().slice(0, 7));

    const isDirty = from !== selectedFrom || to !== selectedTo;

    const applyPeriod = () => {
        router.get(
            dashboard.url({
                query: {
                    car: selectedCarId ?? undefined,
                    from,
                    to,
                },
            }),
        );
    };

    return (
        <div className="flex items-center gap-2">
            <MonthPicker
                value={from}
                max={to}
                onChange={setFrom}
                label="From month"
            />
            <span className="text-xs text-muted-foreground">–</span>
            <MonthPicker
                value={to}
                min={from}
                max={currentMonth}
                onChange={setTo}
                label="To month"
            />
            {isDirty && <Button onClick={applyPeriod}>Apply</Button>}
        </div>
    );
}
