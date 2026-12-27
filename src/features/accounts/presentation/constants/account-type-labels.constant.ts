import { ACCOUNT_TYPE, type AccountType } from "src/features/accounts/core/domain/enums/account-type.enum";

export const ACCOUNT_TYPE_LABELS: Record<AccountType, string> = {
    [ACCOUNT_TYPE.CASH]: "Efectivo",
    [ACCOUNT_TYPE.BANK]: "Banco",
    [ACCOUNT_TYPE.CARD]: "Tarjeta",
};
