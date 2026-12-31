import { defineConfig as pack } from '@bemedev/dev-utils/pack';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  pack: pack({
    root: 'src',
    sourcemap: true,
    dts: true,
    clean: true,
    nodeProtocol: 'strip',

    excludesTS: [
      'src/**/__tests__/**',
      'src/**/*.test.ts',
      'src/**/*.test-d.ts',
      'src/**/*.fixtures.ts',
      'src/**/fixtures.ts',
      'src/fixtures/**/*.ts',
    ],
  }),

  run: {
    tasks: {
      pack: {
        command: 'vp pack',

        cache: {
          input: ['src/**', 'package.json', 'tsconfig.json', '!**/*.gen.ts'],
          output: ['lib/**'],
        },
      },
    },
  },
});
