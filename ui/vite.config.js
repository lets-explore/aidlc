import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { APP_FULL_TITLE } from './src/constants/branding';
// Replaces the %APP_FULL_TITLE% placeholder in index.html with the shared branding constant.
function htmlBrandingPlugin() {
    return {
        name: 'html-branding',
        transformIndexHtml: function (html) {
            return html.replace(/%APP_FULL_TITLE%/g, APP_FULL_TITLE);
        }
    };
}
export default defineConfig({
    plugins: [react(), htmlBrandingPlugin()],
    server: {
        port: 5173
    }
});
