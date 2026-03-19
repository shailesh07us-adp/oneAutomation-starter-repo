import { expect, test } from '../../src/fixtures/project.fixture';

test.describe('Accessibility baseline', () => {
  test('Login page satisfies shared accessibility checks', async ({
    page,
    appContext,
    accessibilityAuditor,
  }) => {
    await page.goto(`${appContext.baseUrl}/login`);
    await expect(page).toHaveURL(/\/login$/);

    await accessibilityAuditor.expectNoViolations({
      pageName: 'Login page',
    });
  });
});
