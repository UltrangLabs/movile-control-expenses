import z from "zod";

import { checkIsWholeCents } from "src/core/adapters/calculations/domain/helpers/money.helper";
import { CURRENCY_CODES } from "src/core/adapters/format/domain/constants/currency.constant";

import { ACCOUNT_TYPE } from "src/features/accounts/core/domain/enums/account-type.enum";
import { BACKUP_VERSION } from "src/features/backup/core/domain/entities/backup.entity";
import { CATEGORY_ICON } from "src/features/transactions/core/domain/enums/category-icon.enum";
import { TRANSACTION_TYPE } from "src/features/transactions/core/domain/enums/transaction.enum";

const COLOR_REGEX = /^#[0-9a-f]{6}$/i;

// Far above what the forms allow, so it only stops manipulated files
const MAX_TEXT_CHARACTERS = 1000;

const DateSchema = z.iso.datetime().transform((value) => new Date(value));

const AccountSchema = z.object({
    id: z.uuid(),
    name: z.string().min(1).max(MAX_TEXT_CHARACTERS),
    type: z.enum(ACCOUNT_TYPE),
    icon: z.string().min(1).max(MAX_TEXT_CHARACTERS),
    initialBalance: z.number().refine(checkIsWholeCents),
});

const CategorySchema = z.object({
    id: z.uuid(),
    name: z.string().min(1).max(MAX_TEXT_CHARACTERS),
    // As when the app opens, an unknown icon does not invalidate the category
    icon: z.enum(CATEGORY_ICON).catch(CATEGORY_ICON.OTHER),
    color: z.string().regex(COLOR_REGEX),
    // Missing in the backups made before the budgets existed
    monthlyLimit: z.number().positive().refine(checkIsWholeCents).nullable().default(null),
});

const TransactionSchema = z.object({
    id: z.uuid(),
    type: z.enum(TRANSACTION_TYPE),
    amount: z.number().positive().refine(checkIsWholeCents),
    categoryId: z.uuid(),
    description: z.string().max(MAX_TEXT_CHARACTERS),
    accountId: z.uuid(),
    date: DateSchema,
});

const checkHasUniqueIds = (items: { id: string }[]): boolean => new Set(items.map(({ id }) => id)).size === items.length;

export const BackupValidateSchema = z
    .object({
        version: z.literal(BACKUP_VERSION),
        createdAt: DateSchema,
        accounts: z.array(AccountSchema).refine(checkHasUniqueIds),
        categories: z.array(CategorySchema).min(1).refine(checkHasUniqueIds),
        transactions: z.array(TransactionSchema).refine(checkHasUniqueIds),
        budget: z.number().nonnegative().refine(checkIsWholeCents),
        // Missing in the backups made before the currency could be chosen
        currency: z.enum(CURRENCY_CODES).nullable().default(null),
    })
    .refine(({ accounts, categories, transactions }) => {
        const accountIds = new Set(accounts.map(({ id }) => id));
        const categoryIds = new Set(categories.map(({ id }) => id));

        return transactions.every(({ accountId, categoryId }) => accountIds.has(accountId) && categoryIds.has(categoryId));
    });
