import { Form } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    NativeSelect,
    NativeSelectOption,
} from '@/components/ui/native-select';
import {
    store as storeExpense,
    update as updateExpense,
} from '@/routes/cars/expenses';
import type { Car, CarExpense } from '@/types';

interface ExpenseFormProps {
    formType: 'create' | 'edit';
    car: Pick<Car, 'id'>;
    expenseTypes: string[];
    expense?: CarExpense;
}

export default function ExpenseForm({
    formType,
    car,
    expenseTypes,
    expense,
}: ExpenseFormProps) {
    const action =
        formType === 'edit' && expense
            ? updateExpense.form({ car: car.id, carExpense: expense.id })
            : storeExpense.form(car.id);

    return (
        <Card>
            <Form {...action} className="flex flex-col gap-6 px-4">
                {({ errors, processing }) => (
                    <>
                        <div className="grid gap-2">
                            <Label htmlFor="expense_type">Type</Label>
                            <NativeSelect
                                id="expense_type"
                                name="expense_type"
                                required
                                defaultValue={expense?.expense_type ?? ''}
                            >
                                <NativeSelectOption value="" disabled>
                                    Vælg type
                                </NativeSelectOption>
                                {expenseTypes.map((expenseType) => (
                                    <NativeSelectOption
                                        key={expenseType}
                                        value={expenseType}
                                    >
                                        {expenseType}
                                    </NativeSelectOption>
                                ))}
                            </NativeSelect>
                            <InputError message={errors.expense_type} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="amount">Amount</Label>
                            <Input
                                id="amount"
                                name="amount"
                                type="number"
                                inputMode="decimal"
                                step="0.01"
                                required
                                defaultValue={expense?.amount ?? ''}
                                placeholder="0,00"
                            />
                            <InputError message={errors.amount} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="description">Description</Label>
                            <Input
                                id="description"
                                name="description"
                                type="text"
                                autoComplete="off"
                                defaultValue={expense?.description ?? ''}
                            />
                            <InputError message={errors.description} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="vendor">Vendor</Label>
                            <Input
                                id="vendor"
                                name="vendor"
                                type="text"
                                autoComplete="off"
                                defaultValue={expense?.vendor ?? ''}
                            />
                            <InputError message={errors.vendor} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="invoice_date">Invoice date</Label>
                            <Input
                                id="invoice_date"
                                name="invoice_date"
                                type="date"
                                defaultValue={expense?.invoice_date ?? ''}
                            />
                            <InputError message={errors.invoice_date} />
                        </div>
                        <Button
                            className="w-full"
                            type="submit"
                            disabled={processing}
                        >
                            {formType === 'edit'
                                ? 'Update Expense'
                                : 'Create Expense'}
                        </Button>
                    </>
                )}
            </Form>
        </Card>
    );
}
