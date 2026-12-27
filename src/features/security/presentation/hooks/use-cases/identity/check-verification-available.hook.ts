import { useQuery } from "@tanstack/react-query";

import type { QueryResult } from "src/shared/interfaces/tan-stack.interface";

import { ExecuteCheckVerificationAvailableUseCase } from "src/features/security/core/di/security.dependency";

export const useCheckVerificationAvailable = (): QueryResult<boolean> => {
    const {
        data: isAvailable,
        isLoading,
        isFetching,
        isError,
        error,
        isSuccess,
        refetch,
    } = useQuery({
        queryKey: ["identity-verification"],
        queryFn: ExecuteCheckVerificationAvailableUseCase,
        // The user can leave to set a screen lock and come back
        refetchOnWindowFocus: "always",
    });

    return {
        data: isAvailable,
        isLoading,
        isFetching,
        hasError: isError,
        errorDetails: error,
        isSuccessful: isSuccess,
        refetch,
    };
};
