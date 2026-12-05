import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    watch: {
      // Screenshot tooling keeps a Chrome profile here; its locked files crash the watcher on Windows.
      // .setup-evidence holds the user's own test vault and must never trigger reloads.
      ignored: ['**/.taste-skill/**', '**/.setup-evidence/**', '**/docs/screenshots/**'],
    },
  },
});
