import { useQuery, type UseQueryResult } from "@tanstack/react-query";

import { ExecuteGetReadNotificationsUseCase } from "src/features/notifications/core/di/notification.dependency";

export const useGetReadNotifications = (): UseQueryResult<string[]> => {
    return useQuery({
        queryKey: ["read-notifications"],
        queryFn: () => ExecuteGetReadNotificationsUseCase(),
    });
};
