import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'adambloom-net',
    compatibilityDate: '2026-12-01',
    compatibilityFlags: ['nodejs_compat'],
    env: {
      LOOPS: bindings.kv({
        id: '52b49aad47c24c87825d099db4bc1cff',
      }),
    },
  },
});
