import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";

import {
    ExecuteCreateCategoryUseCase,
    ExecuteUpdateCategoryUseCase,
} from "src/features/transactions/core/di/transaction.dependency";

interface UseSaveCategoryProps {
    /** When it is missing, a new category is created. */
    readonly categoryId: string | undefined;
    readonly onSuccess: () => void;
}

export const useSaveCategory = (props: UseSaveCategoryProps): MutationResult<CategoryEntity, Error, unknown> => {
    const { categoryId, onSuccess } = props;
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error, isSuccess } = useMutation({
        meta: { hasInlineError: true },
        mutationFn: (categoryData: unknown) => {
            return categoryId
                ? ExecuteUpdateCategoryUseCase(categoryId, categoryData)
                : ExecuteCreateCategoryUseCase(categoryData);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["categories"] });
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
