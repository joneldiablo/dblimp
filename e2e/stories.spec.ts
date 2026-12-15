import { test, expect } from "@playwright/test";

test("every showcase story renders without a story error", async ({ page }) => {
  test.setTimeout(300_000);

  await page.goto("/");
  const storyIds = await page
    .locator("[data-story-id]")
    .evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("data-story-id") || "")
    );

  expect(storyIds.length).toBeGreaterThan(100);

  const failures: string[] = [];
  for (const storyId of storyIds) {
    const pageErrors: string[] = [];
    const onPageError = (error: Error) => pageErrors.push(error.message);
    page.on("pageerror", onPageError);

    await page.goto(`/preview.html?story=${encodeURIComponent(storyId)}`, {
      waitUntil: "domcontentloaded",
    });

    try {
      await page.waitForSelector(
        '[data-testid="story-container"], [data-testid="story-error"]',
        { timeout: 15_000 }
      );
    } catch (error) {
      failures.push(
        `${storyId}: timeout waiting for story (${error instanceof Error ? error.message : String(error)})`
      );
      page.off("pageerror", onPageError);
      continue;
    }

    const errorLocator = page.locator('[data-testid="story-error"]');
    if (await errorLocator.count()) {
      failures.push(
        `${storyId}: story-error -> ${(await errorLocator.first().innerText()).slice(0, 240)}`
      );
    }

    const container = page.locator('[data-testid="story-container"]');
    if (await container.count()) {
      const childCount = await container
        .first()
        .evaluate((element) => element.children.length);
      if (childCount === 0) failures.push(`${storyId}: rendered empty container`);
      const attributesCount = Number(
        (await container.first().getAttribute("data-attributes-count")) || 0
      );
      if (attributesCount === 0) {
        failures.push(`${storyId}: no editable attributes declared`);
      }
    }

    if (pageErrors.length) {
      failures.push(`${storyId}: pageerror -> ${pageErrors.join(" | ").slice(0, 240)}`);
    }

    page.off("pageerror", onPageError);
  }

  expect(failures, failures.join("\n")).toEqual([]);
});
