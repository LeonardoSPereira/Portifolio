import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    globals: false,
    clearMocks: true,
    restoreMocks: true,
    passWithNoTests: true,
    env: {
      NEXT_PUBLIC_CONTACT_EMAIL: 'test@leonardopereira.dev',
      NEXT_PUBLIC_GITHUB_URL: 'https://github.com/test-user',
      NEXT_PUBLIC_LINKEDIN_URL: 'https://linkedin.com/in/test-user',
    },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov', 'json-summary'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.test.{ts,tsx}',
        'src/**/*.dom.test.ts',
        'src/**/*.d.ts',
        'src/components/ui/**',
        'src/i18n/dictionaries/**',
        'src/lib/**',
      ],
      thresholds: {
        statements: 80,
        branches: 80,
        functions: 80,
        lines: 80,
        perFile: {
          statements: 80,
          branches: 80,
          functions: 80,
          lines: 80,
        },
      },
    },
    projects: [
      {
        extends: true,
        test: {
          name: 'node',
          environment: 'node',
          include: ['src/**/*.test.ts'],
          exclude: ['src/**/*.dom.test.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'jsdom',
          environment: 'jsdom',
          include: ['src/**/*.test.tsx', 'src/**/*.dom.test.ts'],
          setupFiles: ['tests/setup/dom.ts'],
        },
      },
    ],
  },
})
