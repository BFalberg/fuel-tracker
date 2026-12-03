export type DashboardCar = {
    id: number;
    name: string;
};

export type MonthlyTrend = {
    month: string;
    cost: number;
    efficiency: number | null;
    distance: number;
    liters: number;
};

export type DashboardStats = {
    id: number;
    name: string;
    isElectric: boolean;
    stats: {
        currentMonth: {
            amount: number;
            kilometers: number;
            litersThisMonth: number;
        };
        averages: {
            monthlyAmount: number;
            monthlyKilometers: number;
            monthlyLiters: number;
        };
        totals: {
            amount: number;
            kilometers: number;
            pricePerKilometer: number;
            pricePerUnit: number | null;
        };
        efficiency: { currentMonth: number | null; allTime: number | null };
        monthlyTrends: MonthlyTrend[];
    };
};
