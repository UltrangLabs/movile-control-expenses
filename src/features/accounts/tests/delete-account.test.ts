import { describe, expect, it, type Mocked, vi } from "vitest";

import type { AccountsRepository } from "src/features/accounts/core/domain/repositories/accounts.repository";

import { DeleteAccountUseCase } from "src/features/accounts/core/application/use-cases/accounts/delete-account.use-case";

const createRepository = (): Mocked<AccountsRepository> => ({
    getAccounts: vi.fn(),
    createAccount: vi.fn(),
    updateAccount: vi.fn(),
    deleteAccount: vi.fn().mockResolvedValue(undefined),
});

describe("DeleteAccountUseCase", () => {
    it("does not delete an account with transactions", async () => {
        const repository = createRepository();
        const useCase = new DeleteAccountUseCase(repository, async () => true);

        await expect(useCase.execute("1")).rejects.toThrow("No puedes eliminar una cuenta con transacciones");
        expect(repository.deleteAccount).not.toHaveBeenCalled();
    });

    it("deletes an account without transactions", async () => {
        const repository = createRepository();

        await new DeleteAccountUseCase(repository, async () => false).execute("1");

        expect(repository.deleteAccount).toHaveBeenCalledWith("1");
    });
});
