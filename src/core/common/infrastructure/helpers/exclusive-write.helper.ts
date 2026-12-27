let lastWrite: Promise<unknown> = Promise.resolve();

/**
 * Runs the writes one by one. Each one reads a list, changes it and saves it whole, so two at the
 * same time would lose the changes of the first. Do not call it inside another exclusive write:
 * it would wait for itself.
 */
export const runExclusiveWrite = <T>(write: () => Promise<T>): Promise<T> => {
    // A write that fails must not stop the next ones
    const currentWrite = lastWrite.then(write, write);

    lastWrite = currentWrite;

    return currentWrite;
};
