import { test, expect } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';

test('Verify Saleshandy Signup and Onboarding Flow', async ({ page }) => {
  const signupPage = new SignupPage(page);

  // Step 1: Navigate to the sign-up page
  await signupPage.navigateToSignup();

  // Step 2: Fill out the form details (the code dynamically appends a timestamp to create a unique email)
  await signupPage.fillSignupForm(
    'Vishal', 
    'Patil', 
    'vishupatil391@gmail.com', 
    '+91 9921110599', 
    'Vishu@9922'
  );

  // Step 3: Ensure successful arrival at the onboarding or next page
  // (Here we can verify the dashboard or onboarding URL)
  await page.waitForTimeout(5000); // Wait for the page to load completely
});