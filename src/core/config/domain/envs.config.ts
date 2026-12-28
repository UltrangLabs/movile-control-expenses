interface Environments {
    /** Encrypts the backups. With another value, the backups created before cannot be read. */
    readonly seedWord: string;
}

const readVariable = (name: string): string => {
    const value: unknown = import.meta.env[name];

    if (typeof value !== "string" || !value) {
        throw new Error(`Falta la variable de entorno ${name}. Revisa .env.template.`);
    }

    return value;
};

/** The only place that reads the environment. The app does not start if a variable is missing. */
export const envs: Environments = {
    seedWord: readVariable("VITE_SEED_WORD"),
};
