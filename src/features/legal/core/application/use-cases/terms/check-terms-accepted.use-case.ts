import { TERMS_VERSION } from "src/features/legal/core/domain/entities/terms-acceptance.entity";
import type { TermsRepository } from "src/features/legal/core/domain/repositories/terms.repository";

export class CheckTermsAcceptedUseCase {
    public constructor(private readonly termsRepository: TermsRepository) {}

    /** Accepting an older version is not enough. */
    public async execute(): Promise<boolean> {
        const acceptance = await this.termsRepository.getAcceptance();

        return acceptance !== null && acceptance.version >= TERMS_VERSION;
    }
}
