import type { UuidStrategy } from "src/core/adapters/uuid/domain/interface/uuid-strategy.interface";
import type { Uuid } from "src/core/common/domain/types/uuid.type";

export class UuidGeneratorContext {
    private strategy: UuidStrategy;

    public constructor(strategy: UuidStrategy) {
        this.strategy = strategy;
    }

    public setUuidStrategy(strategy: UuidStrategy): void {
        this.strategy = strategy;
    }

    public generateUuid(): Uuid {
        return this.strategy.generateUuid();
    }
}
