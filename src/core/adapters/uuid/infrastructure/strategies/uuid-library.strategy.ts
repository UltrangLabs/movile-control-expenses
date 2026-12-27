import { v4 as generateUniversallyUniqueIdentifier } from "uuid";

import type { UuidStrategy } from "src/core/adapters/uuid/domain/interface/uuid-strategy.interface";
import type { Uuid } from "src/core/common/domain/types/uuid.type";

export class UuidLibraryStrategy implements UuidStrategy {
    public generateUuid(): Uuid {
        const sessionUniqueIdentifier = generateUniversallyUniqueIdentifier();

        return sessionUniqueIdentifier as Uuid;
    }
}
