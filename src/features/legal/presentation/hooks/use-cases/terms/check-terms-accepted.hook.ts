import { useQuery } from "@tanstack/react-query";

import type { QueryResult } from "src/shared/interfaces/tan-stack.interface";

import { ExecuteCheckTermsAcceptedUseCase } from "src/features/legal/core/di/legal.dependency";

export const useCheckTermsAccepted = (): QueryResult<boolean> => {
    const {
        data: isAccepted,
        isLoading,
        isFetching,
        isError,
        error,
        isSuccess,
        refetch,
    } = useQuery({
        queryKey: ["terms"],
        queryFn: ExecuteCheckTermsAcceptedUseCase,
    });

    return {
        data: isAccepted,
        isLoading,
        isFetching,
        hasError: isError,
        errorDetails: error,
        isSuccessful: isSuccess,
        refetch,
    };
};
