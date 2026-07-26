import { defineConfig } from '@playwright/test';

export default defineConfig({
  globalSetup: require.resolve('./utils/global-setup.ts'),
  use: {
    baseURL: 'https://my.saleshandy.com/',
    storageState: 'utils/storageState.json', // Saved session state will be used across all tests
    headless: true,
  },
});