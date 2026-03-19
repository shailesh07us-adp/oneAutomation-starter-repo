import { expect, test } from '../../src/fixtures/project.fixture';
import { logger } from 'one-automation';

test('Authenticate a payroll user through the login screen', async ({ loginAction, loginPage }) => {
  await test.step('Navigate to the login screen and submit credentials', async () => {
    await loginAction.authenticate('qa.engineer@example.com', 'Password123!');
    logger.info('Submitted login form with test credentials');
  });

  await test.step('Validate the authenticated landing state', async () => {
    await expect(loginPage.getWelcomeBanner()).toContainText('Taylor Quality');
    logger.info('Successfully authenticated and landed on the welcome page');
  });
});
