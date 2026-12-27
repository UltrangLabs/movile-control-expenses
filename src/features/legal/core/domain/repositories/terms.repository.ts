import type { TermsAcceptanceEntity } from "src/features/legal/core/domain/entities/terms-acceptance.entity";

export abstract class TermsRepository {
    public abstract getAcceptance(): Promise<TermsAcceptanceEntity | null>;
    public abstract saveAcceptance(acceptance: TermsAcceptanceEntity): Promise<void>;
}
