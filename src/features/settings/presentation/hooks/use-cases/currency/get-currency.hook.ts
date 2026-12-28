import { useQuery, type UseQueryResult } from "@tanstack/react-query";

import type { CurrencyCode } from "src/core/adapters/format/domain/constants/currency.constant";

import { ExecuteGetCurrencyUseCase } from "src/features/settings/core/di/settings.dependency";

export const useGetCurrency = (): UseQueryResult<CurrencyCode | null> => {
    return useQuery({
        queryKey: ["currency"],
        queryFn: () => ExecuteGetCurrencyUseCase(),
    });
};
