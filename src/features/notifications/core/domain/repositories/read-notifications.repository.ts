export abstract class ReadNotificationsRepository {
    public abstract getReadIds(): Promise<string[]>;
    /** Takes the place of the ids saved before. */
    public abstract saveReadIds(ids: string[]): Promise<void>;
}
