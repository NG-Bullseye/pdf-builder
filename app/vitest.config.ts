import { defineConfig } from 'vitest/config';

// @ionic importiert Verzeichnisse; Node-ESM kann das nicht, Vite schon: also durch Vite laden.
export default defineConfig({
  test: { server: { deps: { inline: [/@ionic/] } } },
});
