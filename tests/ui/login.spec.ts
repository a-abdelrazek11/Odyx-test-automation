import { test, expect } from "../../fixtures/test";
import { LoginPage } from "../../pages/LoginPage";

test.describe("Login", () => {
  test("TC-003 | Verify Submit with both Email and Password empty", async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto("/login");

    await loginPage.emailInput().fill("");
    await loginPage.passwordInput().fill("");
    await loginPage.signInButton().click();

    // Assert
    await expect(page.getByRole("status")).toHaveText("Email and password required.");
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Continue with Google", exact: true })).toBeEnabled();
  });
});
