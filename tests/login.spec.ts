import { test, expect } from '@playwright/test';


test('should fill in login form', async ({page}) => {
  await page.goto("/")

  await page.getByTestId("email").fill("bryn2023");

  await page.getByTestId("password").fill("secret123");

  await page.getByTestId("submit").click();

await expect(page.getByTestId("welcome-message")).toBeVisible()
})