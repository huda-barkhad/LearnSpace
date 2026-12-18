import { test, expect } from "@playwright/test";
import { execFileSync } from "node:child_process";
test("admin can create a document and filter the result", async ({ page }) => {
  const key = execFileSync(
    process.execPath,
    ["scripts/provision.mjs", "demo", "admin"],
    { cwd: "backend" },
  )
    .toString()
    .trim();
  await page.goto("http://localhost:3000");
  await page.getByLabel("Workspace key").fill(key);
  await page.getByRole("button", { name: /Continue/ }).click();
  const input = {
    title: "Returns policy",
    text: "Unopened products can be returned within 14 days.",
  };
  for (const [k, value] of Object.entries(input)) {
    const field = page.getByLabel(new RegExp("^" + k, "i")).first();
    if (["priority", "kind"].includes(k)) await field.selectOption(value);
    else await field.fill(value);
  }
  await page.getByRole("button", { name: "Index document" }).click();
  const title = page.getByRole("heading", { name: input.title, exact: true });
  await expect(title).toBeVisible();
  await page.getByLabel("Filter records").fill("zzz-missing");
  await expect(title).toHaveCount(0);
});
