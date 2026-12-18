import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'adambloom.net',
    compatibilityDate: '2026-12-01',
    compatibilityFlags: ['nodejs_compat'],
    env: {
      LOOPS: bindings.kv({
        id: 'loops',
      }),
    },
  },
});
