import type { DateFormatStrategy } from "src/core/adapters/format/domain/interface/date/date-format-strategy.interface";

export class IntlDateFormatStrategy implements DateFormatStrategy {
    public formatDate(date: Date | string): string {
        const dateObj = new Date(date);
        const options: Intl.DateTimeFormatOptions = {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        };

        return new Intl.DateTimeFormat("es-ES", options).format(dateObj);
    }

    public formatMonth(date: Date): string {
        const month = new Intl.DateTimeFormat("es-ES", { month: "long" }).format(date);

        return `${month.charAt(0).toUpperCase()}${month.slice(1)} ${date.getFullYear()}`;
    }
}
