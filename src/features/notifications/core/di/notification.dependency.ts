import { ReadNotificationsDataSourcePreferences } from "src/features/notifications/core/infrastructure/datasources/preferences/read-notifications.datasource";
import { ReadNotificationsRepositoryImpl } from "src/features/notifications/core/infrastructure/repositories/read-notifications.repository";

import { GetReadNotificationsUseCase } from "src/features/notifications/core/application/use-cases/notifications/get-read-notifications.use-case";
import { MarkNotificationsReadUseCase } from "src/features/notifications/core/application/use-cases/notifications/mark-notifications-read.use-case";

//* Repositories
const readNotificationsRepository = new ReadNotificationsRepositoryImpl(new ReadNotificationsDataSourcePreferences());

//* Use Cases
const getReadNotificationsUseCase = new GetReadNotificationsUseCase(readNotificationsRepository);
const markNotificationsReadUseCase = new MarkNotificationsReadUseCase(readNotificationsRepository);

//* Use Cases Actions
export const ExecuteGetReadNotificationsUseCase = getReadNotificationsUseCase.execute.bind(getReadNotificationsUseCase);
export const ExecuteMarkNotificationsReadUseCase = markNotificationsReadUseCase.execute.bind(markNotificationsReadUseCase);
