import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
    appId: "com.zerostack.pocketcap",
    appName: "PocketCap",
    webDir: "dist",
    // Same as --color-background in src/index.css
    backgroundColor: "#0c3c46",
    server: {
        androidScheme: "https",
        errorPath: "update-webview.html",
    },
    android: {
        // Needed by Tailwind CSS 4 and by the JavaScript that Vite generates
        minWebViewVersion: 111,
    },
    plugins: {
        SystemBars: {
            // Light icons, because the background of the app is always dark
            style: "DARK",
        },
    },
};

export default config;
