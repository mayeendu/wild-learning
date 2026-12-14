import { expect, test } from "@playwright/test";
import bn from "../messages/bn.json";
import en from "../messages/en.json";

test("home redirects to Bangla by default", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/bn$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "bn");
  await expect(
    page.getByRole("heading", { level: 1, name: bn.home.heroTitle }),
  ).toBeVisible();
});

test("English home page shows both subjects", async ({ page }) => {
  await page.goto("/en");
  await expect(
    page.getByRole("heading", { level: 1, name: en.home.heroTitle }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: en.home.biologyTitle, exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: en.home.ictTitle, exact: true }),
  ).toBeVisible();
});

test("language toggle switches to the same page in the other language", async ({
  page,
}) => {
  await page.goto("/en/login");
  await page.getByRole("link", { name: en.header.language }).click();
  await expect(page).toHaveURL(/\/bn\/login$/);
  await expect(page.getByRole("heading", { name: bn.login.title })).toBeVisible();
});

test("dashboard sends signed-out visitors to login", async ({ page }) => {
  await page.goto("/en/dashboard");
  await expect(page).toHaveURL(/\/en\/login$/);
  await expect(page.getByRole("button", { name: en.login.google })).toBeVisible();
});
