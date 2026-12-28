const CENTS_PER_UNIT = 100;

export const toCents = (amount: number): number => Math.round(amount * CENTS_PER_UNIT);

/** Adds whole cents, because adding decimals has errors: 0.1 + 0.2 is not 0.3. To subtract, use a negative amount. */
export const sumAmounts = (amounts: number[]): number => {
    const totalCents = amounts.reduce((sum, amount) => sum + toCents(amount), 0);

    // Adding zero turns -0 into 0, which would be shown as "-$0.00"
    return totalCents / CENTS_PER_UNIT + 0;
};

/** Smaller parts than a cent cannot be paid, and they would make the totals not match. */
export const checkIsWholeCents = (amount: number): boolean => toCents(amount) / CENTS_PER_UNIT === amount;
