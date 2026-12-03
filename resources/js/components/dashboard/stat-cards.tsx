import type { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatNumber } from './format';
import type { DashboardStats } from './types';

function StatTile({ title, children }: { title: string; children: ReactNode }) {
    return (
        <Card>
            <CardHeader className="pb-1">
                <CardTitle className="text-xs">{title}</CardTitle>
            </CardHeader>
            <CardContent>{children}</CardContent>
        </Card>
    );
}

function TileNote({ children }: { children: ReactNode }) {
    return <p className="text-[0.7rem] text-muted-foreground">{children}</p>;
}

interface StatCardsProps {
    stats: DashboardStats['stats'];
    /** `kWh` for an electric car, `L` otherwise. */
    energyUnit: string;
}

/** This month's cost as the hero figure, with the four stat tiles below it. */
export default function StatCards({ stats, energyUnit }: StatCardsProps) {
    const { currentMonth, averages, totals, efficiency } = stats;

    return (
        <>
            <Card>
                <CardHeader className="pb-1">
                    <CardTitle className="text-sm">Cost this month</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold">
                        {formatCurrency(currentMonth.amount)}
                    </div>
                    <p className="text-xs text-muted-foreground">
                        avg. {formatCurrency(averages.monthlyAmount)}/month
                    </p>
                </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-3">
                <StatTile title="Efficiency">
                    <p className="font-semibold">
                        {efficiency.currentMonth !== null
                            ? `${efficiency.currentMonth} ${energyUnit}/100km`
                            : '—'}
                    </p>
                    <TileNote>
                        {efficiency.allTime !== null
                            ? `avg. ${efficiency.allTime} ${energyUnit}/100km`
                            : ''}
                    </TileNote>
                </StatTile>
                <StatTile title="Distance">
                    <p className="font-semibold">
                        {formatNumber(currentMonth.kilometers)} km
                    </p>
                    <TileNote>
                        avg. {formatNumber(averages.monthlyKilometers)} km/month
                    </TileNote>
                </StatTile>
                <StatTile title="Price per km">
                    <p className="font-semibold">
                        {formatCurrency(totals.pricePerKilometer)}
                    </p>
                    <TileNote>
                        {formatNumber(totals.kilometers)} km total
                    </TileNote>
                    {totals.pricePerUnit !== null && (
                        <TileNote>
                            {formatCurrency(totals.pricePerUnit)}/{energyUnit}{' '}
                            effective
                        </TileNote>
                    )}
                </StatTile>
                <StatTile title="Fuel">
                    <p className="font-semibold">
                        {formatNumber(currentMonth.litersThisMonth)}{' '}
                        {energyUnit}
                    </p>
                    <TileNote>
                        avg. {formatNumber(averages.monthlyLiters)} {energyUnit}
                        /month
                    </TileNote>
                </StatTile>
            </div>
        </>
    );
}
