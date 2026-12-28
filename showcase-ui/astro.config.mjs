import { defineConfig } from 'astro/config';
// pack.mjs turns this output into ../src/chat/static/ui, which the gateway serves.
export default defineConfig({
  output: 'static',
  build: { format: 'file', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  vite: { build: { assetsInlineLimit: 0, chunkSizeWarningLimit: 2000 } },
});
