const CENTS_PER_UNIT = 100;

/** Removes the decimal error of adding amounts, such as 0.1 + 0.2. */
export const roundToCents = (amount: number): number => {
    // Adding zero turns -0 into 0, which would be shown as "-$0.00"
    return Math.round(amount * CENTS_PER_UNIT) / CENTS_PER_UNIT + 0;
};
