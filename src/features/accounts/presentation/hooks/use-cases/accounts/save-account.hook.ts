import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";

import { ExecuteCreateAccountUseCase, ExecuteUpdateAccountUseCase } from "src/features/accounts/core/di/account.dependency";

interface UseSaveAccountProps {
    /** When it is missing, a new account is created. */
    readonly accountId: string | undefined;
    readonly onSuccess: () => void;
}

export const useSaveAccount = (props: UseSaveAccountProps): MutationResult<AccountEntity, Error, unknown> => {
    const { accountId, onSuccess } = props;
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error, isSuccess } = useMutation({
        meta: { hasInlineError: true },
        mutationFn: (accountData: unknown) => {
            return accountId ? ExecuteUpdateAccountUseCase(accountId, accountData) : ExecuteCreateAccountUseCase(accountData);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["accounts"] });
            onSuccess();
        },
    });

    return {
        executeMutation: mutate,
        isPending,
        hasError: isError,
        errorDetails: error,
        isSuccessful: isSuccess,
    };
};
