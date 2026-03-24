import type { Locator, Page } from '@playwright/test';
import { BasePage, type AppContext } from 'one-automation';

import { LoginLocators } from '../../locators/auth/login.locator';

export class LoginPage extends BasePage {
  public readonly locators: LoginLocators;

  public constructor(page: Page, appContext: AppContext) {
    super(page, appContext);
    this.locators = new LoginLocators(page);
  }

  public async navigateToPage(): Promise<void> {
    await this.page.goto(`${this.appContext.baseUrl}/login`);
    // Optionally wait for page load using the wait utility from BasePage
    // Example: await this.wait.forPageLoad();
  }

  public async fillEmail(email: string): Promise<void> {
    this.logInteraction('Fill email field', { email });
    await this.locators.emailInput.fill(email);
  }

  public async fillPassword(password: string): Promise<void> {
    this.logInteraction('Fill password field', { password: '[secure]' });
    await this.locators.passwordInput.fill(password);
  }

  public async clickSignIn(): Promise<void> {
    this.logInteraction('Click sign in button');
    await this.locators.signInButton.click();
  }

  public getWelcomeBanner(): Locator {
    return this.locators.welcomeBanner;
  }

  public async isLoginFormReady(): Promise<boolean> {
    return this.locators.isEmailFieldVisible();
  }

  public async isWelcomeBannerShown(): Promise<boolean> {
    return this.locators.isWelcomeBannerDisplayed();
  }

  /**
   * Complete login workflow
   * Example of using wait utilities from BasePage for advanced scenarios
   * @param email - User email
   * @param password - User password
   */
  public async performLogin(email: string, password: string): Promise<void> {
    await this.navigateToPage();
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickSignIn();
    // Can use this.wait for additional waits if needed
    // Example: await this.wait.forElementVisible(this.locators.welcomeBanner);
  }
}
