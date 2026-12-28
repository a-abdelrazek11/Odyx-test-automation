import { test, expect } from "../../fixtures/test";
import { LoginPage } from "../../pages/LoginPage";

test.describe("Login", () => {
  test("TC-001 | Verify Log in with valid credentials", async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto("/login");

    await loginPage.emailInput().fill("admin@odyx.com");
    await loginPage.passwordInput().fill(process.env.TEST_PASSWORD ?? '');
    await loginPage.signInButton().click();

    // Assert
    await expect(page).toHaveURL(/\/admin$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Welcome back, Admin");
  });

  test("TC-002 | Verify Log in with an unregistered email and an invalid password", async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto("/login");

    await loginPage.emailInput().fill("unregistered.odyx@example.com");
    await loginPage.passwordInput().fill("WrongPass123!");
    await loginPage.signInButton().click();

    // Assert
    await expect(page.getByRole("status")).toHaveText("No account found for this email. Register or use a demo account.");
    await expect(page).toHaveURL(/\/login$/);
  });

  test("TC-003 | Verify Submit with both Email and Password empty", async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto("/login");

    await loginPage.emailInput().fill("");
    await loginPage.passwordInput().fill("");
    await loginPage.signInButton().click();

    // Assert
    await expect(page.getByRole("status")).toHaveText("Email and password required.");
    await expect(page).toHaveURL(/\/login$/);
    await expect(page).toHaveTitle("Sign in | ODYX");
  });

  test("TC-004 | Verify Show and hide the password", async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto("/login");

    await loginPage.passwordInput().fill(process.env.TEST_PASSWORD ?? '');

    // Assert
    await expect(loginPage.passwordInput()).toHaveAttribute("type", "password");

    await loginPage.eyeIconButton().click();

    // Assert
    await expect(loginPage.passwordInput()).toHaveAttribute("type", "text");

    await page.getByRole("button", { name: "Hide password" }).click();

    // Assert
    await expect(loginPage.passwordInput()).toHaveAttribute("type", "password");
  });
});
