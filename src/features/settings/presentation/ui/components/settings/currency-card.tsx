import { type ReactElement, useState } from "react";

import { CURRENCIES, DEFAULT_CURRENCY_CODE } from "src/core/adapters/format/domain/constants/currency.constant";

import { useGetCurrency } from "src/features/settings/presentation/hooks/use-cases/currency/get-currency.hook";
import { CurrencyDialog } from "src/features/settings/presentation/ui/components/settings/currency-dialog";

export const CurrencyCard = (): ReactElement => {
    const { data: savedCode } = useGetCurrency();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const code = savedCode ?? DEFAULT_CURRENCY_CODE;
    const name = CURRENCIES.find((currency) => currency.code === code)?.name;
    const handleDialogOpen = (): void => setIsDialogOpen(true);
    const handleDialogClose = (): void => setIsDialogOpen(false);

    return (
        <section className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-white">Moneda</h3>
            <p className="text-sm text-white">
                {name} ({code})
            </p>
            <button
                type="button"
                onClick={handleDialogOpen}
                className="min-h-12 rounded-xl border border-border-strong text-sm font-semibold text-primary-light"
            >
                Cambiar moneda
            </button>
            {isDialogOpen && (
                <CurrencyDialog
                    initialCode={code}
                    description="Solo cambia el símbolo y el formato. Tus montos no se convierten."
                    isCancelable
                    onClose={handleDialogClose}
                />
            )}
        </section>
    );
};
