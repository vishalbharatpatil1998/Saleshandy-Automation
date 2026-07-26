import { chromium, FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Navigate to the Saleshandy login page
  await page.goto('https://my.saleshandy.com/');

  // You can complete the login process here once (or handle SSO login)
  // For example, to avoid entering email/password repeatedly or to save state:
  // await page.fill('input[name="email"]', 'your_test_email@domain.com');
  // await page.fill('input[name="password"]', 'your_password');
  // await page.click('button:has-text("Sign in")');
  // await page.waitForURL('**/dashboard');

  // Save the session state so it can be reused across all subsequent tests
  await page.context().storageState({ path: 'utils/storageState.json' });
  await browser.close();
}

export default globalSetup;