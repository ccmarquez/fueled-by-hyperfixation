import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Previews of shared links need the picture's full address, which Vercel knows when it builds the page. */
function shareAddress(): Plugin {
  const site = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return { name: 'share-address', transformIndexHtml: (html) => html.replaceAll('%SITE%', site ? `https://${site}` : '') };
}

export default defineConfig({
  plugins: [react(), shareAddress()],
  server: { host: true, port: 3060 },
});
