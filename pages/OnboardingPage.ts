import { Page } from '@playwright/test';

export class OnboardingPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Select the account type and proceed by clicking continue
    async selectAccountType(accountType: string) {
        await this.page.click(`text="${accountType}"`);
        await this.page.click('button:has-text("Continue")');
    }

    // Complete the onboarding flow for Personal use
    async completePersonalFlow() {
        await this.page.selectOption('select[name="occupation"]', 'Freelancer');
        await this.page.click('button:has-text("Finish")');
    }

    // Complete the onboarding flow for Business
    async completeBusinessFlow() {
        await this.page.click('text="Lead Generation"');
        await this.page.click('button:has-text("Finish")');
    }

    // Complete the onboarding flow for Client
    async completeClientFlow() {
        await this.page.fill('input[name="agencyType"]', 'Marketing Agency');
        await this.page.click('button:has-text("Finish")');
    }

    // Execute the dynamic onboarding flow based on the selected account type
    async executeDynamicOnboarding(accountType: string) {
        await this.selectAccountType(accountType);

        switch (accountType) {
            case 'Personal Use':
                await this.completePersonalFlow();
                break;
            case 'Business':
                await this.completeBusinessFlow();
                break;
            case 'Client':
                await this.completeClientFlow();
                break;
            default:
                throw new Error(`Invalid account type: ${accountType}`);
        }
    }
}