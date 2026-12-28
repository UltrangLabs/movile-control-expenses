interface Environments {
    readonly seedWord: string;
    readonly isDevelopment: boolean;
}

const readVariable = (name: string): string => {
    const value: unknown = import.meta.env[name];

    if (typeof value !== "string" || !value) {
        throw new Error(`Falta la variable de entorno ${name}. Revisa .env.template.`);
    }

    return value;
};

export const envs: Environments = {
    seedWord: readVariable("VITE_SEED_WORD"),
    isDevelopment: import.meta.env.DEV,
};
