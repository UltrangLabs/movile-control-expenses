import { loadEnv, type Plugin } from "vite";
import { defineConfig } from "vitest/config";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";

import path from "node:path";

/** The app never needs the internet: only its own files can run or be loaded. */
const CONTENT_SECURITY_POLICY = [
    "default-src 'none'",
    "script-src 'self'",
    // Needed by the inline styles of the components and by drag and drop
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
].join("; ");

/** Only in the build, because the development server of Vite uses inline scripts. */
const contentSecurityPolicy = (): Plugin => ({
    name: "content-security-policy",
    apply: "build",
    transformIndexHtml: () => [
        {
            tag: "meta",
            attrs: { "http-equiv": "Content-Security-Policy", content: CONTENT_SECURITY_POLICY },
            injectTo: "head-prepend",
        },
    ],
});

/** Stops the build, so an app that could not start is never published. */
const requiredEnvironment = (names: string[]): Plugin => ({
    name: "required-environment",
    apply: "build",
    config: (_config, { mode }) => {
        const variables = loadEnv(mode, __dirname);
        const missingNames = names.filter((name) => !variables[name]);

        if (missingNames.length > 0) {
            throw new Error(`Faltan variables de entorno: ${missingNames.join(", ")}. Revisa .env.template.`);
        }
    },
});

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        tailwindcss(),
        react(),
        babel({ presets: [reactCompilerPreset()] }),
        contentSecurityPolicy(),
        requiredEnvironment(["VITE_SEED_WORD"]),
    ],
    test: {
        // The tests never use the real seed
        env: { VITE_SEED_WORD: "seed-for-tests" },
    },
    resolve: {
        alias: {
            src: path.resolve(__dirname, "./src"),
        },
    },
});
