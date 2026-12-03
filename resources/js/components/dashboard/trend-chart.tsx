import { useState } from 'react';
import { Bar, BarChart, Cell, XAxis } from 'recharts';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { type ChartConfig, ChartContainer } from '@/components/ui/chart';
import { cn } from '@/lib/utils';
import { formatCurrency, formatMonthLabel, formatNumber } from './format';
import type { MonthlyTrend } from './types';

type ChartTab = 'cost' | 'efficiency' | 'distance' | 'refuel';

const chartConfig = {
    value: { label: 'Value', color: 'var(--accent)' },
} satisfies ChartConfig;

const chartTabs: { tab: ChartTab; label: string }[] = [
    { tab: 'refuel', label: 'Refuel' },
    { tab: 'cost', label: 'Cost' },
    { tab: 'efficiency', label: 'Efficiency' },
    { tab: 'distance', label: 'Distance' },
];

/** The figure each tab charts for a month. */
const trendValue: Record<ChartTab, (trend: MonthlyTrend) => number> = {
    cost: (trend) => trend.cost,
    efficiency: (trend) => trend.efficiency ?? 0,
    refuel: (trend) => trend.liters,
    distance: (trend) => trend.distance,
};

interface TrendChartProps {
    monthlyTrends: MonthlyTrend[];
    /** `kWh` for an electric car, `L` otherwise. */
    energyUnit: string;
}

export default function TrendChart({
    monthlyTrends,
    energyUnit,
}: TrendChartProps) {
    const [activeTab, setActiveTab] = useState<ChartTab>('refuel');
    const [selectedBar, setSelectedBar] = useState<number | null>(null);

    const chartData = monthlyTrends.map((trend) => ({
        month: formatMonthLabel(trend.month),
        value: trendValue[activeTab](trend),
        rawMonth: trend.month,
    }));

    const formatChartValue = (value: number) => {
        switch (activeTab) {
            case 'cost':
                return formatCurrency(value);
            case 'efficiency':
                return `${value} ${energyUnit}/100km`;
            case 'refuel':
                return `${formatNumber(value)} ${energyUnit}`;
            default:
                return `${formatNumber(value)} km`;
        }
    };

    /**
     * Hover tooltips are a pointer affordance, so the chart is read by tapping a
     * bar instead and the value is shown in the card header. Defaults to the
     * most recent month so a value is always on screen.
     */
    const readoutIndex =
        selectedBar !== null && selectedBar < chartData.length
            ? selectedBar
            : chartData.length - 1;
    const readout = chartData[readoutIndex];

    const selectTab = (tab: ChartTab) => {
        setActiveTab(tab);
        setSelectedBar(null);
    };

    return (
        <Card>
            <CardHeader className="gap-3 pb-2">
                <div className="grid grid-cols-4 gap-1 rounded-lg bg-input p-1">
                    {chartTabs.map(({ tab, label }) => (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => selectTab(tab)}
                            className={cn(
                                'min-h-10 rounded-md px-1 text-xs font-medium transition-colors',
                                activeTab === tab
                                    ? 'bg-accent text-primary'
                                    : 'text-muted-foreground',
                            )}
                        >
                            {label}
                        </button>
                    ))}
                </div>
                {readout && (
                    <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold">
                            {formatChartValue(readout.value)}
                        </span>
                        <span className="text-xs text-muted-foreground">
                            {readout.month}
                        </span>
                    </div>
                )}
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-52 w-full">
                    <BarChart
                        data={chartData}
                        margin={{ top: 4, right: 4, left: 4, bottom: 0 }}
                    >
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 11 }}
                            interval="preserveStartEnd"
                            minTickGap={12}
                        />
                        <Bar
                            dataKey="value"
                            fill="var(--color-value)"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={40}
                            onClick={(_, index) => setSelectedBar(index)}
                        >
                            {chartData.map((entry, index) => (
                                <Cell
                                    key={`${entry.month}-${index}`}
                                    fillOpacity={
                                        index === readoutIndex ? 1 : 0.55
                                    }
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
