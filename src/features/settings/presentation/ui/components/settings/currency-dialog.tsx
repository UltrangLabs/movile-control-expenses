import { type ReactElement, useState } from "react";

import { CURRENCIES, type CurrencyCode } from "src/core/adapters/format/domain/constants/currency.constant";

import { getErrorMessage } from "src/shared/helpers/error-message.helper";
import { WindowsModal } from "src/shared/ui/components/windows-modal";

import { useSaveCurrency } from "src/features/settings/presentation/hooks/use-cases/currency/save-currency.hook";

interface CurrencyDialogProps {
    readonly initialCode: CurrencyCode;
    readonly description: string;
    readonly isCancelable: boolean;
    readonly onClose: () => void;
}

export const CurrencyDialog = (props: CurrencyDialogProps): ReactElement => {
    const { initialCode, description, isCancelable, onClose: handleClose } = props;
    const [selectedCode, setSelectedCode] = useState(initialCode);
    const { executeMutation, isPending, errorDetails } = useSaveCurrency({ onSuccess: handleClose });

    const handleSaveClick = (): void => executeMutation(selectedCode);

    // The initial one goes first, so it is seen without scrolling
    const currencies = CURRENCIES.toSorted((first, second) => {
        return Number(second.code === initialCode) - Number(first.code === initialCode);
    });

    return (
        <WindowsModal label="Elige tu moneda" onClose={handleClose}>
            <h2 className="text-lg font-bold text-white">Elige tu moneda</h2>
            <p className="mt-2 text-sm text-foreground-secondary">{description}</p>
            <fieldset className="mt-4 max-h-[45vh] overflow-y-auto rounded-xl bg-surface-overlay p-2">
                <legend className="sr-only">Moneda</legend>
                {currencies.map(({ code, name }) => {
                    const handleCodeChange = (): void => setSelectedCode(code);

                    return (
                        <label key={code} className="flex min-h-12 items-center gap-3 rounded-lg px-2 text-sm text-white">
                            <input
                                type="radio"
                                name="currency"
                                value={code}
                                checked={selectedCode === code}
                                onChange={handleCodeChange}
                                className="h-5 w-5 flex-shrink-0 accent-primary-light"
                            />
                            <span className="flex-1">{name}</span>
                            <span className="text-foreground-secondary">{code}</span>
                        </label>
                    );
                })}
            </fieldset>
            {errorDetails && (
                <p role="alert" className="mt-3 text-sm font-medium text-white">
                    {getErrorMessage(errorDetails)}
                </p>
            )}
            <div className="mt-5 flex gap-3">
                {isCancelable && (
                    <button
                        type="button"
                        onClick={handleClose}
                        className="min-h-12 flex-1 rounded-xl border border-border-strong text-sm font-semibold text-white"
                    >
                        Cancelar
                    </button>
                )}
                <button
                    type="button"
                    onClick={handleSaveClick}
                    disabled={isPending}
                    className="min-h-12 flex-1 rounded-xl bg-primary text-sm font-bold text-white disabled:opacity-50"
                >
                    {isCancelable ? "Guardar" : "Continuar"}
                </button>
            </div>
        </WindowsModal>
    );
};
