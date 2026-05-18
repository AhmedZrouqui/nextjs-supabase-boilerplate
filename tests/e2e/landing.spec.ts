import { expect, test } from "@playwright/test";

test("landing page renders the public boilerplate overview", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: "Ship faster with auth, billing, and data already wired.",
    }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "View on GitHub" }).first()).toBeVisible();
  await expect(page.getByText("Built with a focused SaaS toolkit.")).toBeVisible();
  await expect(page.getByText("Clean folders for generated SaaS apps.")).toBeVisible();
});
