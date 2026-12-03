export const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('da-DK', {
        style: 'currency',
        currency: 'DKK',
    }).format(amount);

export const formatNumber = (value: number) =>
    new Intl.NumberFormat('da-DK').format(value);

/** Turns a `YYYY-MM` month into its short Danish name. */
export const formatMonthLabel = (month: string) => {
    const [year = '', monthNumber = ''] = month.split('-');

    return new Date(
        Number.parseInt(year),
        Number.parseInt(monthNumber) - 1,
    ).toLocaleDateString('da-DK', { month: 'short' });
};
