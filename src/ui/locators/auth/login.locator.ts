import type { Page } from '@playwright/test';

export class LoginLocators {
  public constructor(private readonly page: Page) {}

  // Locator getters
  public get emailInput() {
    return this.page.getByLabel('Email');
  }

  public get passwordInput() {
    return this.page.getByLabel('Password');
  }

  public get signInButton() {
    return this.page.getByRole('button', { name: 'Sign in' });
  }

  public get welcomeBanner() {
    return this.page.getByTestId('welcome-banner');
  }

  // Utility methods
  public async isEmailFieldVisible(): Promise<boolean> {
    return this.emailInput.isVisible();
  }

  public async isSignInButtonEnabled(): Promise<boolean> {
    return this.signInButton.isEnabled();
  }

  public async isWelcomeBannerDisplayed(): Promise<boolean> {
    return this.welcomeBanner.isVisible();
  }

  public async getWelcomeBannerText(): Promise<string> {
    return (await this.welcomeBanner.textContent()) ?? '';
  }
}
