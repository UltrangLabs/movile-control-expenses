/**
 * Splits a whole number (cents or percentage points) into whole parts that always add up to it.
 * Rounding each part alone loses units: 100 between three is 33 + 33 + 33. Here it is 34 + 33 + 33.
 * The missing units go to the parts that lost the most and, in a tie, to the first ones.
 */
export const distributeUnits = (units: number, weights: number[]): number[] => {
    const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);

    if (totalWeight === 0) {
        return weights.map(() => 0);
    }

    const exactParts = weights.map((weight) => (units * weight) / totalWeight);
    const parts = exactParts.map(Math.floor);
    const missingUnits = units - parts.reduce((sum, part) => sum + part, 0);

    const indexesByLoss = exactParts
        .map((exactPart, index) => ({ index, loss: exactPart - parts[index] }))
        .toSorted((first, second) => second.loss - first.loss)
        .slice(0, missingUnits)
        .map(({ index }) => index);

    return parts.map((part, index) => (indexesByLoss.includes(index) ? part + 1 : part));
};
