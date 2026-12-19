import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const width of [320, 390, 768, 1024, 1440]) {
  test("Layout " + width, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    await page.setViewportSize({ width, height: 844 });
    for (const path of ["/", "/en/"]) {
      await page.goto(path);
      const label = path === "/en/" ? "Download Resume" : "Baixar currículo";
      await expect(page.locator(".resume summary")).toHaveText([label, label]);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("h1")).toHaveText("Jonathan Pestana");
      await expect(page.locator(".project")).toHaveCount(3);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      expect(
        await page
          .locator(".card,h1,h2,.cta")
          .evaluateAll((nodes) =>
            nodes
              .filter((n) => n.scrollWidth > n.clientWidth + 2)
              .map((n) => n.textContent),
          ),
      ).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}
test("Menu, keyboard and touch targets", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.locator(".hamb");
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("nav a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.mouse.click(10, 500);
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  await page.locator('nav a[href="#contato"]').click();
  await expect(page.locator("#contato h2")).toBeInViewport();
});
test("Theme, locale, CV and social links", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Tema escuro").click();
  await page.locator(".tools a").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  for (const code of ["EN", "PT"]) {
    for (const section of [".hero", "#contato"]) {
      const menu = page.locator(section + " .resume");
      for (const [index, role] of [
        "Flutter",
        code === "EN" ? "Support" : "Suporte",
      ].entries()) {
        await menu.locator("summary").click();
        const download = page.waitForEvent("download");
        await menu.locator("a").nth(index).click();
        const file = await download;
        expect(file.suggestedFilename()).toBe(
          "Jonathan-Pestana-" + role + "-" + code + ".pdf",
        );
        expect(await file.failure()).toBeNull();
        await expect(menu.locator(".resume-options")).toBeHidden();
      }
    }
    await page.locator(".tools a").click();
  }
  expect(
    await page
      .locator(".project a")
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute("href"))),
  ).toEqual([
    "https://www.instagram.com/infinitepay/",
    "https://www.instagram.com/infinitepay/",
    "https://www.instagram.com/chatwithjim/",
  ]);
});
test("Clipboard and live feedback", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByLabel("Copiar e-mail").click();
  await expect(page.getByRole("status")).toHaveText("E-mail copiado");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "jhoo.alves@hotmail.com",
  );
});
test("Timeline in both directions", async ({ page }) => {
  await page.goto("/");
  for (const index of [0, 1, 2, 1]) {
    const dot = page.locator(".timeline-dot").nth(index);
    await dot.evaluate((el) =>
      scrollBy({
        top: el.getBoundingClientRect().top - innerHeight * 0.48,
        behavior: "instant",
      }),
    );
    await expect(dot).toHaveClass(/current/);
    await expect(page.locator(".reached")).toHaveCount(index + 1);
  }
  await expect(page.locator(".entered")).toHaveCount(3);
});
test("Reduced motion and accessibility", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto("/");
    await expect(page.locator(".beam")).toBeHidden();
    const result = await new AxeBuilder({ page }).analyze();
    expect(result.violations.map((v) => v.id)).toEqual([]);
  }
});
test("Static markup without JavaScript", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("/en/");
  await expect(page.locator("#experiencia h2")).toHaveText(
    "Professional experience",
  );
  await expect(page.locator(".timeline .card").first()).toBeVisible();
  await page.close();
});

test("Résumé menu keyboard and narrow viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  for (const section of [".hero", "#contato"]) {
    const menu = page.locator(section + " .resume");
    const trigger = menu.locator("summary");
    await trigger.focus();
    await page.keyboard.press("Enter");
    const link = menu.getByRole("link", { name: "Desenvolvimento Flutter" });
    await expect(link).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await expect(link).toBeHidden();
    await trigger.click();
    await expect(link).toBeVisible();
    await page.mouse.click(5, 300);
    await expect(link).toBeHidden();
  }
});

test("Glass follows the pointer within each surface and respects reduced motion", async ({
  page,
}) => {
  await page.goto("/");
  const surfaces = page.locator(".glass, .cta, .card, .selection");
  expect(
    await surfaces.evaluateAll((nodes) =>
      nodes.every((node) => {
        const lens = node.querySelector(":scope > .optics");
        return (
          lens &&
          getComputedStyle(lens).overflow === "hidden" &&
          getComputedStyle(lens).pointerEvents === "none" &&
          getComputedStyle(lens, "::before").borderImageSource.includes("edge-")
        );
      }),
    ),
  ).toBe(true);
  const copy = page.getByRole("button", { name: "Copiar e-mail" });
  const lens = copy.locator(".optics");
  await copy.hover();
  await expect(lens).toHaveAttribute("style", /--x:/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect
    .poll(() => lens.evaluate((el) => getComputedStyle(el, "::after").content))
    .toBe("none");
});
