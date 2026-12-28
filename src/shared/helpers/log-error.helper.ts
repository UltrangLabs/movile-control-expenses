import { envs } from "src/core/config/domain/envs.config";

/** The technical detail is only for the developers, so the published app does not write it. */
export const logError = (error: unknown): void => {
    if (envs.isDevelopment) {
        console.error(error);
    }
};
