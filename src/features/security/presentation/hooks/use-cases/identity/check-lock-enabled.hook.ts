import { useQuery } from "@tanstack/react-query";

import type { QueryResult } from "src/shared/interfaces/tan-stack.interface";

import { ExecuteCheckLockEnabledUseCase } from "src/features/security/core/di/security.dependency";

export const useCheckLockEnabled = (): QueryResult<boolean> => {
    const {
        data: isEnabled,
        isLoading,
        isFetching,
        isError,
        error,
        isSuccess,
        refetch,
    } = useQuery({
        queryKey: ["identity-lock"],
        queryFn: ExecuteCheckLockEnabledUseCase,
    });

    return {
        data: isEnabled,
        isLoading,
        isFetching,
        hasError: isError,
        errorDetails: error,
        isSuccessful: isSuccess,
        refetch,
    };
};
