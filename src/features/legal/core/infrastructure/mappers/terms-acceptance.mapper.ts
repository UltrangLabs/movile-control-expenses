import { TermsAcceptanceEntity } from "src/features/legal/core/domain/entities/terms-acceptance.entity";

export interface TermsAcceptanceMapper {
    toEntity(rawObject: unknown): TermsAcceptanceEntity | null;
}

export class TermsAcceptanceMapperImpl implements TermsAcceptanceMapper {
    /** Damaged data counts as not accepted, so the user is only asked again. */
    public toEntity(rawObject: unknown): TermsAcceptanceEntity | null {
        const { version, acceptedAt } = (rawObject ?? {}) as Record<string, unknown>;

        if (typeof version !== "number" || typeof acceptedAt !== "string") {
            return null;
        }

        return new TermsAcceptanceEntity(version, new Date(acceptedAt));
    }
}
