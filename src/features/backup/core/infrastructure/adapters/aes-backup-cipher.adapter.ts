import type { BackupCipher } from "src/features/backup/core/domain/interfaces/backup-cipher.interface";

const ALGORITHM = "AES-GCM";
const KEY_BITS = 256;
const SALT_BYTES = 16;
const IV_BYTES = 12;

/** Large files would exceed the number of arguments that a function accepts. */
const CHUNK_BYTES = 32_768;

const KEY_PURPOSE = "pocketcap-backup";

interface EncryptedBackup {
    readonly salt: string;
    readonly iv: string;
    readonly data: string;
}

/** AES-256-GCM: hides the content and also detects any change in it. */
export class AesBackupCipherAdapter implements BackupCipher {
    public constructor(private readonly seedWord: string) {}

    public async encrypt(content: string): Promise<string> {
        // New for each file, so two equal backups do not look the same
        const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES));
        const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES));
        const key = await this.createKey(salt);
        const data = await crypto.subtle.encrypt({ name: ALGORITHM, iv }, key, new TextEncoder().encode(content));

        const backup: EncryptedBackup = {
            salt: this.toBase64(salt),
            iv: this.toBase64(iv),
            data: this.toBase64(new Uint8Array(data)),
        };

        return JSON.stringify(backup);
    }

    public async decrypt(encryptedContent: string): Promise<string> {
        const { salt, iv, data } = JSON.parse(encryptedContent) as EncryptedBackup;
        const key = await this.createKey(this.fromBase64(salt));
        const content = await crypto.subtle.decrypt({ name: ALGORITHM, iv: this.fromBase64(iv) }, key, this.fromBase64(data));

        return new TextDecoder().decode(content);
    }

    private async createKey(salt: Uint8Array<ArrayBuffer>): Promise<CryptoKey> {
        const encoder = new TextEncoder();
        const seed = await crypto.subtle.importKey("raw", encoder.encode(this.seedWord), "HKDF", false, ["deriveKey"]);

        return await crypto.subtle.deriveKey(
            { name: "HKDF", hash: "SHA-256", salt, info: encoder.encode(KEY_PURPOSE) },
            seed,
            { name: ALGORITHM, length: KEY_BITS },
            false,
            ["encrypt", "decrypt"],
        );
    }

    private toBase64(bytes: Uint8Array): string {
        let text = "";

        for (let start = 0; start < bytes.length; start += CHUNK_BYTES) {
            text += String.fromCharCode(...bytes.subarray(start, start + CHUNK_BYTES));
        }

        return btoa(text);
    }

    private fromBase64(text: string): Uint8Array<ArrayBuffer> {
        return Uint8Array.from(atob(text), (character) => character.charCodeAt(0));
    }
}
