import { beforeEach, describe, expect, it, vi } from "vitest";

import privacyPolicy from "src/features/legal/presentation/documents/privacy-policy.md?raw";
import termsAndConditions from "src/features/legal/presentation/documents/terms-and-conditions.md?raw";
import { parseLegalDocument } from "src/features/legal/presentation/helpers/parse-legal-document.helper";

const { storage } = vi.hoisted(() => ({ storage: new Map<string, string>() }));

vi.mock("@capacitor/preferences", () => ({
    Preferences: {
        get: async ({ key }: { key: string }): Promise<{ value: string | null }> => ({ value: storage.get(key) ?? null }),
        set: async ({ key, value }: { key: string; value: string }): Promise<void> => {
            storage.set(key, value);
        },
    },
}));

const { ExecuteAcceptTermsUseCase, ExecuteCheckTermsAcceptedUseCase } =
    await import("src/features/legal/core/di/legal.dependency");

describe("terms", () => {
    beforeEach(() => storage.clear());

    it("are accepted only after the user accepts them", async () => {
        expect(await ExecuteCheckTermsAcceptedUseCase()).toBe(false);

        await ExecuteAcceptTermsUseCase();

        expect(await ExecuteCheckTermsAcceptedUseCase()).toBe(true);
    });

    it.each(['{"version":0,"acceptedAt":"2026-01-01T00:00:00.000Z"}', "null", "{}", "dañado"])(
        "are asked again when the saved answer is %s",
        async (value) => {
            storage.set("termsAcceptance", value);

            expect(await ExecuteCheckTermsAcceptedUseCase()).toBe(false);
        },
    );

    it.each([
        ["privacy policy", privacyPolicy, 10],
        ["terms", termsAndConditions, 9],
    ])("shows the whole %s without pending data", (_name, content, sections) => {
        const blocks = parseLegalDocument(content);

        expect(blocks.filter(({ type }) => type === "heading")).toHaveLength(sections);
        expect(blocks.flatMap(({ lines }) => lines).join("\n")).not.toMatch(/[[\]#]/);
    });
});
