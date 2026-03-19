import { expect, test } from '../../src/fixtures/project.fixture';

test.describe('Security baseline', () => {
  test('Login page exposes expected security protections', async ({
    page,
    appContext,
    securityAuditor,
  }) => {
    const loginUrl = `${appContext.baseUrl}/login`;
    const response = await page.goto(loginUrl);
    expect(response, 'Expected the login route to return a browser response.').not.toBeNull();
    await expect(page).toHaveURL(/\/login$/);

    await securityAuditor.expectBaseline({
      pageName: 'Login page',
      url: loginUrl,
      response,
    });
  });
});
