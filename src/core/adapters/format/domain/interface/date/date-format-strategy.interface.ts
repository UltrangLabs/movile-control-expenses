export interface DateFormatStrategy {
    formatDate(date: Date | string): string;
    formatMonth(date: Date): string;
}
