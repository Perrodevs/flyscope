import { test, expect } from "@playwright/test";

test("deep links to anatomy, shows pair direction and switches languages", async ({
  page,
}) => {
  await page.goto("./#atlas");
  await page.getByRole("link", { name: "Locate in explorer" }).nth(2).click();
  await expect(page.locator(".context-box h2")).toHaveText("Central complex");
  await page.locator(".connection select").selectOption({ index: 1 });
  await expect(page.locator(".pair-detail")).toContainText(
    "16 sampled contact sites",
  );
  await page.getByRole("button", { name: "ES", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await page.reload();
  await expect(page.locator(".context-box h2")).toHaveText("Complejo central");
});

test("exposes the gallery attribution and returns focus when dismissed", async ({
  page,
}) => {
  await page.goto("./#gallery");
  await page.getByRole("button", { name: "Microscopy", exact: true }).click();
  const first = page.locator(".gallery-card").first();
  await first.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Original source" }),
  ).toHaveAttribute("href", /elifesciences/);
  await page.keyboard.press("Escape");
  await expect(first).toBeFocused();
});

test("still teaches region anatomy without WebGL", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === "webgl2"
        ? null
        : Reflect.apply(original, this, [type, ...args]);
    } as typeof original;
  });
  await page.goto("./#explorer");
  await expect(page.locator(".stage-fallback img")).toHaveAttribute(
    "src",
    /whole-brain.webp$/,
  );
  await page
    .getByRole("button", { name: "Mushroom bodies", exact: true })
    .click();
  await expect(page.locator(".stage-fallback img")).toHaveAttribute(
    "src",
    /regions\/mushroom.webp$/,
  );
  await expect(page.locator(".context-box")).toContainText("Kenyon cells");
});
