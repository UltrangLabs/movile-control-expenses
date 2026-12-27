const DATE_PART_LENGTH = 2;

/** Formats a date as the local `YYYY-MM-DD` value expected by date inputs. */
export const formatDateInputValue = (date: Date): string => {
    const month = String(date.getMonth() + 1).padStart(DATE_PART_LENGTH, "0");
    const day = String(date.getDate()).padStart(DATE_PART_LENGTH, "0");

    return `${date.getFullYear()}-${month}-${day}`;
};
