export interface BackupCipher {
    encrypt(content: string): Promise<string>;
    /** Fails when the content was changed or was encrypted with another seed. */
    decrypt(encryptedContent: string): Promise<string>;
}
