import type { LoginPage } from '../../pages/auth/login.page';

export class LoginAction {
  public constructor(private readonly loginPage: LoginPage) {}

  public async authenticate(email: string, password: string): Promise<void> {
    await this.loginPage.navigateToPage();
    await this.loginPage.fillEmail(email);
    await this.loginPage.fillPassword(password);
    await this.loginPage.clickSignIn();
  }
}
