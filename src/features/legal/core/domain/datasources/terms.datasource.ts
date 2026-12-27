import type { TermsAcceptanceEntity } from "src/features/legal/core/domain/entities/terms-acceptance.entity";

export abstract class TermsDatasource {
    /** Returns null when the user has not accepted any version. */
    public abstract getAcceptance(): Promise<TermsAcceptanceEntity | null>;
    public abstract saveAcceptance(acceptance: TermsAcceptanceEntity): Promise<void>;
}
