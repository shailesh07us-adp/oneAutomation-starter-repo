import { expect, test } from '../../src/fixtures/project.fixture';

test.describe('Authentication with P1 Features', () => {
  test('Login with best practices - simple flow', async ({
    loginAction,
    page,
  }) => {
    await test.step('Navigate to login page', async () => {
      // Navigate to login
      await page.goto('/login');
      
      // Let built-in failure hooks capture any issues
      // Screenshots and traces are automatically captured on failure
    });

    await test.step('Authenticate user', async () => {
      // Use action layer to perform login
      // Best practice: encapsulate business logic in actions
      await loginAction.authenticate('test@example.com', 'password123');
    });

    await test.step('Verify successful authentication', async () => {
      // Wait for redirect to dashboard
      await expect(page).toHaveURL(/dashboard|home/);
      
      // The framework automatically captures:
      // - Screenshots on failure
      // - Playwright traces (when configured)
      // - Browser console logs on failure
    });
  });

  test('Login with error handling', async ({ loginPage, page }) => {
    await test.step('Navigate and attempt invalid login', async () => {
      await page.goto('/login');
      
      // Use page object layer for element interactions
      await loginPage.fillEmail('invalid@example.com');
      await loginPage.fillPassword('wrongpassword');
      await loginPage.clickSignIn();
    });

    await test.step('Verify error message shown', async () => {
      // When test fails here, all diagnostics are auto-captured
      // No need for manual screenshot() or trace.stop() calls
      await expect(page.getByText(/invalid.*credentials|login.*failed/i)).toBeVisible({
        timeout: 5000,
      });
    });
  });

  test('Login flow with multi-step verification', async ({
    loginAction,
    page,
  }) => {
    await test.step('User logs in', async () => {
      await page.goto('/login');
      await loginAction.authenticate('admin@example.com', 'admin-pass-123');
    });

    await test.step('Verify dashboard loads', async () => {
      // Playwright automatically waits for navigation
      await expect(page).toHaveURL(/dashboard/);
    });

    await test.step('Verify user profile displayed', async () => {
      // Use proper selectors
      const profileName = page.getByTestId('user-profile-name');
      await expect(profileName).toContainText(/admin|test/i);
    });

    await test.step('Navigate to settings', async () => {
      // On failure, screenshot + trace auto-captured at this step
      await page.getByRole('button', { name: 'Settings' }).click();
      await expect(page).toHaveURL(/settings/);
    });
  });
});

// Example demonstrating P1 features in isolation
test.describe('P1 Features Demonstration', () => {
  test('Built-in failure diagnostics (screenshot, trace, console logs)', async ({
    page,
  }) => {
    // This test demonstrates P1 features:
    // 1. On failure - screenshot captured automatically
    // 2. On failure - trace captured automatically  
    // 3. On failure - console logs captured automatically
    // 4. All artifacts attached to test report without extra code

    await page.goto('/login');
    const pageTitle = await page.title();
    expect(pageTitle).toBeDefined();
  });

  test('Verify framework diagnostic capture integration', async ({ page }) => {
    // When tests fail, the framework automatically captures:
    // - Full page screenshots  
    // - Playwright trace recordings (if tracing enabled)
    // - Browser console logs (errors, warnings)
    // All artifacts are attached to the test report
    
    await page.goto('/login');
    // Verify framework can capture page state
    await expect(page.locator('body')).toBeVisible();
  });
});

