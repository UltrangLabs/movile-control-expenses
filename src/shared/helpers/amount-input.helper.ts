const AMOUNT_REGEX = /^\d*(?:[.,]\d{0,2})?$/;

export const checkIsAmountInput = (value: string): boolean => AMOUNT_REGEX.test(value);

/** Accepts comma or dot as decimal separator. An empty value is zero. */
export const parseAmountInput = (value: string): number => Number(value.replace(",", "."));
