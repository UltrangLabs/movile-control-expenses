import { describe, expect, it } from "vitest";

import { distributeUnits } from "src/core/adapters/calculations/domain/helpers/distribute.helper";
import { checkIsWholeCents, sumAmounts } from "src/core/adapters/calculations/domain/helpers/money.helper";

const sum = (values: number[]): number => values.reduce((total, value) => total + value, 0);

describe("sumAmounts", () => {
    it.each([
        [[0.1, 0.2], 0.3],
        [[0.3, -0.1, -0.2], 0],
        [[0.33, 0.33, 0.33], 0.99],
        [[1.1, 2.2, -3.3], 0],
        [[], 0],
    ])("adds %j exactly", (amounts, total) => {
        // toBe also tells 0 from -0, which would be shown as "-$0.00"
        expect(sumAmounts(amounts)).toBe(total);
    });

    it("does not accumulate errors after many amounts", () => {
        expect(sumAmounts(Array.from({ length: 100_000 }, () => 0.01))).toBe(1000);
    });
});

describe("checkIsWholeCents", () => {
    it("accepts every amount with two decimals and rejects smaller parts", () => {
        const amounts = Array.from({ length: 100_000 }, (_, cents) => Number((cents / 100).toFixed(2)));

        expect(amounts.every(checkIsWholeCents)).toBe(true);
        expect([0.333, 1.005, 0.30000000000000004].some(checkIsWholeCents)).toBe(false);
    });
});

describe("distributeUnits", () => {
    it.each([
        // One dollar between three
        [100, [1, 1, 1], [34, 33, 33]],
        [1, [1, 1, 1], [1, 0, 0]],
        [100, [2, 1], [67, 33]],
        [100, [999, 1], [100, 0]],
        [100, [0, 0], [0, 0]],
        [100, [], []],
    ])("splits %i by %j into %j", (units, weights, parts) => {
        expect(distributeUnits(units, weights)).toEqual(parts);
    });

    it("never loses or creates a unit", () => {
        for (let units = 1; units <= 200; units += 1) {
            for (let people = 1; people <= 30; people += 1) {
                const weights = Array.from({ length: people }, (_, index) => (index % 7) + 0.37);

                expect(sum(distributeUnits(units, weights))).toBe(units);
            }
        }
    });
});
