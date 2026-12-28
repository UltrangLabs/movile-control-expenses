import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";

import { ERROR_MESSAGES } from "src/core/errors/domain/constants/error-messages.constant";

import { getErrorMessage } from "src/shared/helpers/error-message.helper";
import { logError } from "src/shared/helpers/log-error.helper";
import { notificationStore } from "src/shared/stores/notification.store";

export const createQueryClient = (): QueryClient => {
    return new QueryClient({
        defaultOptions: {
            queries: {
                refetchOnWindowFocus: false,
                retry: 1,
                // Retrying on mount would alternate forever between the loading screen and the views
                retryOnMount: false,
            },
        },
        queryCache: new QueryCache({
            onError: (error) => {
                logError(error);
                notificationStore.show(getErrorMessage(error, ERROR_MESSAGES.LOAD));
            },
        }),
        mutationCache: new MutationCache({
            onError: (error, _variables, _onMutateResult, mutation) => {
                logError(error);

                // Forms show their own error next to the save button
                if (mutation.meta?.hasInlineError) {
                    return;
                }

                notificationStore.show(getErrorMessage(error));
            },
        }),
    });
};
