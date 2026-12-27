import { UuidGeneratorSingleton } from "src/core/adapters/uuid/infrastructure/generator/uuid.generator";
import type { UUIDHelper } from "src/core/common/domain/types/uuid.type";

const adapterUuidGenerator = UuidGeneratorSingleton.getInstance();

export const uuidHelper: UUIDHelper = () => {
    return adapterUuidGenerator.generateUuid();
};
