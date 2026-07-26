import { Page } from '@playwright/test';

export class SignupPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Navigate directly to the signup page
  async navigateToSignup() {
    await this.page.goto('https://my.saleshandy.com/signup');
  }

  // Fill in the form details with user information
  async fillSignupForm(firstName: string, lastName: string, email: string, phone: string, pass: string) {
    await this.page.getByRole('textbox', { name: 'John', exact: true }).fill(firstName);
    await this.page.getByRole('textbox', { name: 'Doe', exact: true }).fill(lastName);
    await this.page.getByRole('textbox', { name: 'johndoe@example.com' }).fill(email);
    await this.page.getByRole('textbox', { name: '1 (702) 123-' }).fill(phone);
    await this.page.getByRole('textbox', { name: 'Minimum 8 Characters' }).fill(pass);
  }

  // Click on the sign-up button to submit the form
  async submitForm() {
    await this.page.getByRole('button', { name: 'Sign up', exact: true }).click();
  }
}