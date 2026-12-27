export abstract class BackupFileDatasource {
    /** Returns the place where the user can find the file. */
    public abstract saveFile(fileName: string, content: string): Promise<string>;
}
