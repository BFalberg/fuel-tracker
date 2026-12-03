import { Head } from '@inertiajs/react';
import ExpenseForm from '@/components/car-expense-form';
import Heading from '@/components/heading';
import AppLayout from '@/layouts/app-layout';
import type { Car, CarExpense } from '@/types';

interface EditProps {
    car: Car;
    expense: CarExpense;
    expenseTypes: string[];
}

export default function Edit({ car, expense, expenseTypes }: EditProps) {
    return (
        <AppLayout>
            <Head title="Edit Expense" />
            <Heading level={1} title={`Edit Expense for ${car.name}`} />
            <ExpenseForm
                formType="edit"
                car={car}
                expenseTypes={expenseTypes}
                expense={expense}
            />
        </AppLayout>
    );
}
