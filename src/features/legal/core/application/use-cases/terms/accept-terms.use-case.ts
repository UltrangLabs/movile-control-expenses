import { TERMS_VERSION, TermsAcceptanceEntity } from "src/features/legal/core/domain/entities/terms-acceptance.entity";
import type { TermsRepository } from "src/features/legal/core/domain/repositories/terms.repository";

export class AcceptTermsUseCase {
    public constructor(private readonly termsRepository: TermsRepository) {}

    public async execute(): Promise<void> {
        await this.termsRepository.saveAcceptance(new TermsAcceptanceEntity(TERMS_VERSION, new Date()));
    }
}
