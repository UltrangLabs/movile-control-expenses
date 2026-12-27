import { TermsDataSourcePreferences } from "src/features/legal/core/infrastructure/datasources/preferences/terms.datasource";
import { TermsAcceptanceMapperImpl } from "src/features/legal/core/infrastructure/mappers/terms-acceptance.mapper";
import { TermsRepositoryImpl } from "src/features/legal/core/infrastructure/repositories/terms.repository";

import { AcceptTermsUseCase } from "src/features/legal/core/application/use-cases/terms/accept-terms.use-case";
import { CheckTermsAcceptedUseCase } from "src/features/legal/core/application/use-cases/terms/check-terms-accepted.use-case";

const termsDataSource = new TermsDataSourcePreferences(new TermsAcceptanceMapperImpl());
const termsRepository = new TermsRepositoryImpl(termsDataSource);

const checkTermsAcceptedUseCase = new CheckTermsAcceptedUseCase(termsRepository);
const acceptTermsUseCase = new AcceptTermsUseCase(termsRepository);

export const ExecuteCheckTermsAcceptedUseCase = checkTermsAcceptedUseCase.execute.bind(checkTermsAcceptedUseCase);
export const ExecuteAcceptTermsUseCase = acceptTermsUseCase.execute.bind(acceptTermsUseCase);
