import type { TermsDatasource } from "src/features/legal/core/domain/datasources/terms.datasource";
import type { TermsAcceptanceEntity } from "src/features/legal/core/domain/entities/terms-acceptance.entity";
import type { TermsRepository } from "src/features/legal/core/domain/repositories/terms.repository";

export class TermsRepositoryImpl implements TermsRepository {
    public constructor(private readonly termsDatasource: TermsDatasource) {}

    public getAcceptance(): Promise<TermsAcceptanceEntity | null> {
        return this.termsDatasource.getAcceptance();
    }

    public saveAcceptance(acceptance: TermsAcceptanceEntity): Promise<void> {
        return this.termsDatasource.saveAcceptance(acceptance);
    }
}
