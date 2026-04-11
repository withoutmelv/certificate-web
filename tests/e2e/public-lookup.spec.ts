import { expect, test } from "@playwright/test";

test("finds a seeded certificate", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Enter certificate number").fill("CERT-001");
  await page.getByRole("button", { name: "Verify Certificate" }).click();

  await expect(page.getByText("Ava Chen")).toBeVisible();
  await expect(page.getByText("Working at Height")).toBeVisible();
});

test.describe("i18n", () => {
  test.use({ locale: "zh-CN" });

  test("defaults to Chinese when browser locale is Chinese", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("lang", "zh");
    await expect(page.getByText("一步完成证书有效性核验。")).toBeVisible();
  });
});

test("manual language switch persists across navigation", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "中文" }).click();

  await expect(page.locator("html")).toHaveAttribute("lang", "zh");
  await expect(page.getByText("一步完成证书有效性核验。")).toBeVisible();

  await page.goto("/admin/login");
  await expect(page.getByText("后台入口")).toBeVisible();
});

test("admin can sign in and sign out in demo mode", async ({ page }) => {
  await page.goto("/admin/login");
  await page.getByLabel("Email").fill("admin@example.com");
  await page.getByLabel("Password").fill("demo-pass-123");
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page).toHaveURL(/\/admin$/);
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/admin\/login$/);
});
