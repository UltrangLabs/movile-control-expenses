/** Increase it when the documents change in a way that the user must accept again. */
export const TERMS_VERSION = 1;

export class TermsAcceptanceEntity {
    public constructor(
        public readonly version: number,
        public readonly acceptedAt: Date,
    ) {}
}
