import type { Uuid } from "src/core/common/domain/types/uuid.type";

export interface UuidStrategy {
    generateUuid(): Uuid;
}
