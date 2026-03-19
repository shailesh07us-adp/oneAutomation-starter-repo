import { expect, oneQATest } from 'one-automation';

import { LoginAction } from '../ui/actions/auth/login.action';
import { LoginPage } from '../ui/pages/auth/login.page';

interface ProjectFixtures {
  loginPage: LoginPage;
  loginAction: LoginAction;
}

export const test = oneQATest.extend<ProjectFixtures>({
  loginPage: async ({ page, appContext }, use) => {
    await use(new LoginPage(page, appContext));
  },
  loginAction: async ({ loginPage }, use) => {
    await use(new LoginAction(loginPage));
  },
});

export { expect };
