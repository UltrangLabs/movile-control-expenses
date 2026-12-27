/** Tells whether an account is referenced by records of another feature. */
export type AccountUsageChecker = (accountId: string) => Promise<boolean>;
