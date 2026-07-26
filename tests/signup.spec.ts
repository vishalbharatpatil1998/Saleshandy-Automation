import { test, expect } from '@playwright/test';
import { SignupPage } from '../pages/SignupPage';
import { OnboardingPage } from '../pages/OnboardingPage';

// Array of account types to parameterize the test execution
const accountTypes = ['Personal Use', 'Business', 'Client'];

for (const accountType of accountTypes) {
    test(`Verify complete flow for account type: ${accountType}`, async ({ page }) => {
        const signupPage = new SignupPage(page);
        const onboardingPage = new OnboardingPage(page);

        // Step 1: Navigate to the sign-up page
        await signupPage.navigateToSignup();
        
        // Generate a unique email for each run to avoid duplication errors
        const uniqueEmail = `vishal.sdet_${Date.now()}@gmail.com`;
        
        // Fill out and submit the sign-up form
        await signupPage.fillSignupForm('Vishal', 'Patil', uniqueEmail, '9999999999', 'Test@1234!');
        await signupPage.submitForm();

        // Step 2: Handle the onboarding flow dynamically based on the selected account type
        await expect(page).toHaveURL(/.*onboarding/); 
        await onboardingPage.executeDynamicOnboarding(accountType);

        // Step 3: Final Validation - Ensure successful redirection to the dashboard
        await expect(page).toHaveURL(/.*dashboard/);
    });
}