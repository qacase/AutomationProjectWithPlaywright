import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(
    page.getByRole('heading', { name: 'Installation' }),
  ).toBeVisible();
});

test('Real Sign up process', async ({ page }) => {
  await page.goto('https://bolt.playrealbrokerage.com/login');

  // Click the get started link.
  await page.getByRole('link', { name: 'Join Real' }).click();
  await page.getByTestId("firstName").fill('Brian');
  await page.getByTestId("lastName").fill('Kane');
  await page.getByTestId("username").fill(`BK${Date.now()}`);
  await page.getByTestId("emailAddress").fill(`brainkane${Date.now()}@gmail.com`);
  await page.getByTestId("country").click();
  await page.getByRole('option', {name: "Canada"}).click();
  await page.getByTestId("password").fill('Helloworld@8695');
  await page.getByTestId("confirmPassword").fill('Helloworld@8695');
  await page.getByRole('checkbox', {name: 'terms'}).check();
  await page.getByRole('checkbox', {name: 'permission'}).check();
  await page.getByRole('button', { name: 'Create Account' }).click();

  await expect(page).toHaveURL('https://bolt.playrealbrokerage.com/onboarding/application-form');
  const logOutBotton = await page.getByTestId("icon-button").last();
  await expect(logOutBotton).toBeVisible();


});