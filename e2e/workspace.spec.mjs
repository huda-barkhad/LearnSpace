import { test, expect } from "@playwright/test";
import { execFileSync } from "node:child_process";
test("create a course, save a lesson and update its status", async ({
  page,
}) => {
  const key = execFileSync(
    process.execPath,
    ["scripts/provision.mjs", "test-" + Date.now(), "admin"],
    { cwd: "backend" },
  )
    .toString()
    .trim();
  await page.goto("http://localhost:3000");
  await page.getByLabel("Workspace key").fill(key);
  await page.getByRole("button", { name: "Continue" }).click();
  async function fill(label, values) {
    const submit = page.getByRole("button", { name: label });
    const form = page.locator("form").filter({ has: submit });
    for (const [field, value] of Object.entries(values)) {
      const control = form.locator("[name=" + field + "]");
      if (["type", "kind", "priority"].includes(field))
        await control.selectOption(value);
      else await control.fill(value);
    }
    await submit.click();
  }
  await fill("Create course", {
    title: "Accessible interfaces",
    instructor: "Hani",
  });
  const row = {
    title: "Keyboard basics",
    content:
      "Use Tab to move between controls. A visible focus ring helps you keep your place.",
    minutes: "10",
  };
  await fill("Add lesson", row);
  const status = page.getByLabel("Status for " + row.title);
  await status.selectOption("Completed");
  await expect(status).toHaveValue("Completed");
  await expect(page.locator("article.row small")).toContainText("· Completed");
  await page.getByLabel("Filter lessons").fill("zzzz-missing");
  await expect(status).toHaveCount(0);
});
