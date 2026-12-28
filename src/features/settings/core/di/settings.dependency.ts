import { changeCurrencyFormat } from "src/core/adapters/format/di/format.dependencies";

import { CurrencyDataSourcePreferences } from "src/features/settings/core/infrastructure/datasources/preferences/currency.datasource";
import { CurrencyRepositoryImpl } from "src/features/settings/core/infrastructure/repositories/currency.repository";

import { GetCurrencyUseCase } from "src/features/settings/core/application/use-cases/currency/get-currency.use-case";
import { SaveCurrencyUseCase } from "src/features/settings/core/application/use-cases/currency/save-currency.use-case";

//* Repositories
const currencyRepository = new CurrencyRepositoryImpl(new CurrencyDataSourcePreferences());

//* Use Cases
const getCurrencyUseCase = new GetCurrencyUseCase(currencyRepository, changeCurrencyFormat);
const saveCurrencyUseCase = new SaveCurrencyUseCase(currencyRepository, changeCurrencyFormat);

//* Use Cases Actions
export const ExecuteGetCurrencyUseCase = getCurrencyUseCase.execute.bind(getCurrencyUseCase);
export const ExecuteSaveCurrencyUseCase = saveCurrencyUseCase.execute.bind(saveCurrencyUseCase);
