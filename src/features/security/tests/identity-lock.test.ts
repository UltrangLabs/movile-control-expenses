import { beforeEach, describe, expect, it, vi } from "vitest";

const { storage, device } = vi.hoisted(() => ({
    storage: new Map<string, string>(),
    device: { isSecure: true, errorCode: "", requests: 0 },
}));

vi.mock("@capacitor/preferences", () => ({
    Preferences: {
        get: async ({ key }: { key: string }): Promise<{ value: string | null }> => ({ value: storage.get(key) ?? null }),
        set: async ({ key, value }: { key: string; value: string }): Promise<void> => {
            storage.set(key, value);
        },
    },
}));

vi.mock("@aparajita/capacitor-biometric-auth", async (importOriginal) => {
    const original = await importOriginal<typeof import("@aparajita/capacitor-biometric-auth")>();

    return {
        ...original,
        BiometricAuth: {
            checkBiometry: async (): Promise<{ deviceIsSecure: boolean }> => ({ deviceIsSecure: device.isSecure }),
            authenticate: async (): Promise<void> => {
                device.requests += 1;

                if (device.errorCode) {
                    throw new original.BiometryError("", device.errorCode as never);
                }
            },
        },
    };
});

const { ExecuteChangeLockUseCase, ExecuteCheckLockEnabledUseCase, ExecuteVerifyIdentityUseCase } =
    await import("src/features/security/core/di/security.dependency");

describe("identity lock", () => {
    beforeEach(() => {
        storage.clear();
        Object.assign(device, { isSecure: true, errorCode: "", requests: 0 });
    });

    it("is off until the user turns it on, and only saves that choice", async () => {
        expect(await ExecuteCheckLockEnabledUseCase()).toBe(false);

        expect(await ExecuteChangeLockUseCase(true)).toBe(true);

        expect(await ExecuteCheckLockEnabledUseCase()).toBe(true);
        expect([...storage]).toEqual([["identityLock", "true"]]);
    });

    it.each([true, false])("does not change to %s when the user cancels", async (isEnabled) => {
        storage.set("identityLock", String(!isEnabled));
        device.errorCode = "userCancel";

        expect(await ExecuteChangeLockUseCase(isEnabled)).toBe(false);
        expect(await ExecuteCheckLockEnabledUseCase()).toBe(!isEnabled);
    });

    it("cannot be turned on without a screen lock", async () => {
        device.isSecure = false;

        await expect(ExecuteChangeLockUseCase(true)).rejects.toThrow("Primero configura un PIN");
        expect(await ExecuteCheckLockEnabledUseCase()).toBe(false);
    });

    it("does not leave the user out when the screen lock is removed later", async () => {
        storage.set("identityLock", "true");
        device.isSecure = false;

        expect(await ExecuteVerifyIdentityUseCase()).toBe(true);
        expect(await ExecuteChangeLockUseCase(false)).toBe(true);
        expect(device.requests).toBe(0);
    });

    it("never lets the user in after an error", async () => {
        device.errorCode = "biometryLockout";
        await expect(ExecuteVerifyIdentityUseCase()).rejects.toThrow("Demasiados intentos");

        device.errorCode = "biometryNotAvailable";
        await expect(ExecuteVerifyIdentityUseCase()).rejects.toThrow("No se pudo verificar");

        device.errorCode = "userCancel";
        expect(await ExecuteVerifyIdentityUseCase()).toBe(false);
    });
});
