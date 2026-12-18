import { test, expect, type Page } from "@playwright/test";

async function openStory(page: Page, storyId: string) {
  await page.goto(`/#${storyId}`);
  const frame = page.frameLocator('[data-testid="preview-frame"]');
  await expect(
    frame.locator(`[data-testid="story-container"][data-story-id="${storyId}"]`)
  ).toBeVisible({ timeout: 20_000 });
  await expect(page.getByTestId("preview-status")).toHaveAttribute(
    "data-ready",
    "true"
  );
  return frame;
}

test.describe("DBLimp showcase workbench", () => {
  test("sidebar groups stories by package folders and loads a preview iframe", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByTestId("showcase-sidebar")).toBeVisible();

    for (const pkg of [
      "core",
      "bs6",
      "design-system",
      "bs5",
      "cms",
      "icomoon",
      "floating",
      "splide",
      "swiper",
      "dnd",
      "chartjs",
      "konva",
      "react-pdf",
      "tabulator",
      "youtube",
    ]) {
      await expect(page.getByTestId(`package-${pkg}`)).toBeVisible();
    }
    await expect(page.getByTestId("folder-bs6-fields-controls")).toBeVisible();
    await expect(page.getByTestId("folder-bs5-containers")).toBeVisible();

    await page.getByTestId("story-bs6-fields-select").click();
    await expect(page.getByTestId("story-breadcrumb")).toContainText(
      "Bootstrap 6 / Fields & Controls"
    );
    const frame = page.frameLocator('[data-testid="preview-frame"]');
    await expect(
      frame.locator(
        '[data-testid="story-container"][data-story-id="bs6/fields/select"]'
      )
    ).toBeVisible({ timeout: 20_000 });
    await expect(page.getByTestId("preview-status")).toHaveAttribute(
      "data-ready",
      "true"
    );
    await expect(page.getByTestId("preview-error")).toHaveCount(0);
  });

  test("search filters the folder tree", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("story-search").fill("AioTable");
    await expect(page.getByTestId("story-bs6-tables-aio-table")).toBeVisible();
    await expect(page.getByTestId("package-cms")).toHaveCount(0);

    await page.getByTestId("story-search").fill("");
    await expect(page.getByTestId("package-cms")).toBeVisible();
  });

  test("width toolbar resizes preview and triggers container queries", async ({
    page,
  }) => {
    await page.goto("/#core/contracts/style-contract");
    const frame = page.frameLocator('[data-testid="preview-frame"]');
    await expect(
      frame.locator('[data-testid="story-container"]')
    ).toBeVisible({ timeout: 20_000 });

    await page.getByTestId("width-360").click();
    await expect
      .poll(async () => (await page.getByTestId("preview-stage").boundingBox())?.width ?? 0)
      .toBeLessThanOrEqual(365);
    await expect(frame.getByTestId("cq-label-compact")).toBeVisible();
    await expect(frame.getByTestId("cq-label-wide")).toBeHidden();

    await page.getByTestId("width-1024").click();
    await expect
      .poll(async () => (await page.getByTestId("preview-stage").boundingBox())?.width ?? 0)
      .toBeGreaterThanOrEqual(900);
    await expect(frame.getByTestId("cq-label-wide")).toBeVisible();
  });

  test("event bus log receives component and raw events and clears them", async ({
    page,
  }) => {
    const frame = await openStory(page, "core/contracts/events");
    await frame.getByTestId("contracts-emit").click();
    const pingEntry = page.locator(
      '[data-testid="event-entry"][data-event-name="ping.events-demo"]'
    );
    await expect(pingEntry).toBeVisible();
    await expect(pingEntry).toContainText("ping #1");

    await page.getByTestId("clear-events").click();
    await expect(page.getByTestId("event-entry")).toHaveCount(0);

    await frame.getByTestId("contracts-emit-raw").click();
    await expect(
      page.locator('[data-testid="event-entry"][data-event-name="custom.event"]')
    ).toBeVisible();
  });

  test("bs6 Action emits click and update events", async ({ page }) => {
    const frame = await openStory(page, "bs6/actions/action");
    await frame.getByTestId("action-click").click();
    await expect(
      page.locator('[data-testid="event-entry"][data-event-name="click.primaryAction"]')
    ).toBeVisible();
    await expect(
      page.locator('[data-testid="event-entry"][data-event-name="update.actionTarget"]')
    ).toBeVisible();
  });

  test("attributes modal edits component props live and resets defaults", async ({
    page,
  }) => {
    const frame = await openStory(page, "bs6/actions/action");
    const attributesButton = page.getByTestId("attributes-button");
    await expect(attributesButton).toContainText("Atributos (8)");
    await attributesButton.click();
    await expect(page.getByTestId("attributes-modal")).toBeVisible();

    await page.getByTestId("attribute-label").fill("Guardar cambios");
    await expect(frame.getByTestId("action-click")).toContainText(
      "Guardar cambios"
    );

    await page.getByTestId("attribute-disabled").check();
    await expect(frame.getByTestId("action-click")).toBeDisabled();

    await page.getByTestId("attribute-icon").fill("");
    await expect(frame.getByTestId("action-click")).not.toContainText("check");

    await page.getByTestId("attributes-reset").click();
    await expect(frame.getByTestId("action-click")).toContainText(
      "Save changes"
    );
    await expect(frame.getByTestId("action-click")).toBeEnabled();

    await page.getByTestId("attributes-close-footer").click();
    await expect(page.getByTestId("attributes-modal")).toHaveCount(0);
  });

  test("attributes modal exposes editable attributes across showcase packages", async ({
    page,
  }) => {
    const sampleStories = [
      "core/containers/container",
      "bs6/fields/select",
      "bs6/tables/aio-table",
      "bs5/actions/action",
      "cms/components/header-blog",
      "chartjs/components/bar-chart",
    ];
    for (const storyId of sampleStories) {
      await openStory(page, storyId);
      const button = page.getByTestId("attributes-button");
      await expect(button).toContainText(/Atributos \([1-9]/);
      await button.click();
      await expect(page.getByTestId("attributes-modal")).toBeVisible();
      const rows = page.locator(".showcase-attribute-row");
      expect(await rows.count()).toBeGreaterThan(0);
      await page.getByTestId("attributes-close").click();
      await expect(page.getByTestId("attributes-modal")).toHaveCount(0);
    }
  });

  test("bs6 and bs5 ScrollContainer scroll vertically as a single viewport", async ({
    page,
  }) => {
    const bs6Frame = await openStory(page, "bs6/containers/scroll");
    const bs6Box = bs6Frame.locator(".ScrollContainer");
    await expect(bs6Box).toHaveCount(1);
    const bs6Metrics = await bs6Box.evaluate((el) => ({
      overflowY: getComputedStyle(el).overflowY,
      scrollHeight: el.scrollHeight,
      clientHeight: el.clientHeight,
      nestedScrollables: el.querySelectorAll(
        '[style*="overflow"], .overflow-auto, .overflow-scroll'
      ).length,
    }));
    expect(bs6Metrics.overflowY).toBe("auto");
    expect(bs6Metrics.scrollHeight).toBeGreaterThan(
      bs6Metrics.clientHeight + 50
    );
    expect(bs6Metrics.nestedScrollables).toBe(0);
    await bs6Frame.getByTestId("scroll-bottom").click();
    await expect
      .poll(() => bs6Box.evaluate((el) => el.scrollTop))
      .toBeGreaterThan(50);
    await bs6Frame.getByTestId("scroll-top").click();
    await expect.poll(() => bs6Box.evaluate((el) => el.scrollTop)).toBe(0);
    await bs6Frame.getByTestId("scroll-append").click();
    await expect(bs6Frame.getByTestId("scroll-count")).toContainText("13 items");

    const bs5Frame = await openStory(page, "bs5/containers/scroll");
    const bs5Box = bs5Frame.getByTestId("scroll-box");
    const bs5Metrics = await bs5Box.evaluate((el) => ({
      overflowY: getComputedStyle(el).overflowY,
      scrollHeight: el.scrollHeight,
      clientHeight: el.clientHeight,
      childScrollable: getComputedStyle(el.firstElementChild as Element)
        .overflowY,
    }));
    expect(bs5Metrics.overflowY).toBe("auto");
    expect(bs5Metrics.scrollHeight).toBeGreaterThan(
      bs5Metrics.clientHeight + 50
    );
    expect(bs5Metrics.childScrollable).not.toBe("auto");
    await bs5Box.evaluate((el) => {
      el.scrollTop = 120;
    });
    await expect
      .poll(() => bs5Box.evaluate((el) => el.scrollTop))
      .toBeGreaterThan(50);
  });

  test("core ScrollContainer responds to update percentage, wheel and drag", async ({
    page,
  }) => {
    const frame = await openStory(page, "core/containers/scroll-container");
    const content = frame.locator("#scroll-demo-container");
    await expect
      .poll(() => content.evaluate((el) => el.style.transform))
      .toContain("translate(0px)");

    await frame.getByTestId("scroll-next").click();
    await expect
      .poll(() => content.evaluate((el) => el.style.transform))
      .not.toContain("translate(0px)");
    await frame.getByTestId("scroll-reset").click();
    await expect
      .poll(() => content.evaluate((el) => el.style.transform))
      .toContain("translate(0px)");

    await content.hover();
    await page.keyboard.down("Shift");
    await page.mouse.wheel(0, 160);
    await page.keyboard.up("Shift");
    await expect
      .poll(() => content.evaluate((el) => el.style.transform))
      .not.toContain("translate(0px)");

    await frame.getByTestId("scroll-reset").click();
    const bar = frame.locator('[role="scrollbar"]');
    await expect(bar).toBeVisible();
    const box = await bar.boundingBox();
    expect(box).toBeTruthy();
    await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await page.mouse.down();
    await page.mouse.move(box!.x + box!.width / 2 + 100, box!.y + box!.height / 2, {
      steps: 4,
    });
    await page.mouse.up();
    await expect
      .poll(() => content.evaluate((el) => el.style.transform))
      .not.toContain("translate(0px)");
    await expect(
      frame.locator('[data-testid="local-event-entry"]').first()
    ).toContainText("scroll-demo");
  });

  test("core ScrollContainer can switch to the native ScrollBar mode", async ({
    page,
  }) => {
    const frame = await openStory(page, "core/containers/scroll-container");
    const content = frame.locator("#scroll-demo-container");
    await page.getByTestId("attributes-button").click();
    await page
      .getByTestId("attribute-scrollBarMode")
      .selectOption({ label: "Nativa (ScrollBar)" });
    await page.getByTestId("attributes-close-footer").click();

    const bar = frame.locator('[role="scrollbar"]');
    await expect(bar).toBeVisible();
    await expect
      .poll(() => bar.evaluate((el) => el.getAttribute("data-dbl-scrollbar")))
      .toBe("horizontal");

    await frame.getByTestId("scroll-next").click();
    await expect
      .poll(() => content.evaluate((el) => el.style.transform))
      .not.toContain("translate(0px)");
    await expect
      .poll(() => bar.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(0);
  });

  test("standalone ScrollBar syncs with arbitrary scrollable content", async ({
    page,
  }) => {
    const frame = await openStory(page, "core/containers/scroll-bar");
    const target = frame.getByTestId("scroll-bar-target");
    const bar = frame.getByTestId("standalone-scrollbar");
    await expect(bar).toBeVisible();
    const metrics = await target.evaluate((el) => ({
      scrollWidth: el.scrollWidth,
      clientWidth: el.clientWidth,
    }));
    expect(metrics.scrollWidth).toBeGreaterThan(metrics.clientWidth + 100);
    await expect
      .poll(() => target.evaluate((el) => getComputedStyle(el).scrollBehavior))
      .toBe("smooth");

    await frame.getByTestId("scroll-bar-next").click();
    await expect
      .poll(() => target.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(100);
    await expect
      .poll(() => bar.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(100);

    await bar.evaluate((el) => {
      el.scrollLeft = 350;
    });
    await expect
      .poll(() => target.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(250);

    await frame.getByTestId("scroll-bar-reset").click();
    await expect.poll(() => target.evaluate((el) => el.scrollLeft)).toBe(0);
    await expect.poll(() => bar.evaluate((el) => el.scrollLeft)).toBe(0);
  });

  test("ScrollBar controls a transform ScrollContainer with sticky table header/footer", async ({
    page,
  }) => {
    const frame = await openStory(page, "core/containers/scroll-table");

    const content1 = frame.locator("#stickyTableStandalone-container");
    const bar1 = frame.getByTestId("sticky-table-standalone-bar");
    await expect(bar1).toBeVisible();
    await expect
      .poll(() => content1.evaluate((el) => el.style.transform))
      .toContain("translate(0px)");

    await bar1.evaluate((el) => {
      el.scrollLeft = 220;
    });
    await expect
      .poll(() => content1.evaluate((el) => el.style.transform))
      .not.toContain("translate(0px)");
    await expect
      .poll(() => content1.evaluate((el) => el.scrollLeft))
      .toBe(0);
    await expect
      .poll(() => content1.evaluate((el) => getComputedStyle(el.parentElement!).overflowX))
      .toBe("clip");

    // No nested vertical scroller: only the preview page scrolls vertically.
    const nestedVerticalScrollers = await frame
      .locator("#story-root")
      .evaluate((root) => {
        const offenders: string[] = [];
        root.querySelectorAll("*").forEach((el) => {
          const cs = getComputedStyle(el);
          if (
            (cs.overflowY === "auto" || cs.overflowY === "scroll") &&
            el.scrollHeight > el.clientHeight + 2
          ) {
            offenders.push(`${el.tagName}.${String(el.className)}`);
          }
        });
        return offenders;
      });
    expect(nestedVerticalScrollers).toEqual([]);
    const pageScroll = await frame.locator("#story-root").evaluate(() => ({
      scrollHeight: document.documentElement.scrollHeight,
      innerHeight: window.innerHeight,
    }));
    expect(pageScroll.scrollHeight).toBeGreaterThan(
      pageScroll.innerHeight + 200
    );

    // Page scroll pins thead to viewport top and tfoot to viewport bottom,
    // then lets tfoot settle at its own table bottom.
    for (const tableId of ["sticky-table-standalone", "sticky-table-portal"]) {
      const table = frame.locator(`[data-testid="${tableId}"]`);
      await table.evaluate((el) => {
        const rect = el.getBoundingClientRect();
        const docTop = rect.top + window.scrollY;
        window.scrollTo({ top: docTop + 100, behavior: "instant" as any });
      });
      await expect
        .poll(() =>
          table.evaluate((el) =>
            Math.abs(
              el.querySelector("thead th")!.getBoundingClientRect().top
            )
          )
        )
        .toBeLessThan(3);
      const spanning = await table.evaluate((el) => {
        const th = el.querySelector("thead th")!.getBoundingClientRect();
        const ft = el.querySelector("tfoot td")!.getBoundingClientRect();
        const footer = el
          .closest(".card")!
          .querySelector(".card-footer")!
          .getBoundingClientRect();
        return {
          headerTop: th.top,
          tableFooterBottom: ft.bottom,
          footerTop: footer.top,
          footerBottom: footer.bottom,
          tableBottom: el.getBoundingClientRect().bottom,
          innerHeight: window.innerHeight,
        };
      });
      expect(Math.abs(spanning.headerTop)).toBeLessThan(3);
      // Sticky bar footer pinned to the viewport bottom, table footer above it.
      expect(
        Math.abs(spanning.footerBottom - spanning.innerHeight)
      ).toBeLessThan(3);
      expect(
        Math.abs(spanning.footerTop - spanning.tableFooterBottom)
      ).toBeLessThan(3);
      expect(spanning.tableBottom).toBeGreaterThan(spanning.innerHeight + 20);

      // Mouse hit-testing and wheel reach the bar (not the transformed content).
      const footerBar = frame.locator(
        `.card:has([data-testid="${tableId}"]) .card-footer [role="scrollbar"]`
      );
      await expect(footerBar).toBeVisible();
      const hitResult = await footerBar.evaluate((bar) => {
        const rect = bar.getBoundingClientRect();
        const hit = document.elementFromPoint(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2
        );
        return {
          isBar: !!hit && (hit === bar || bar.contains(hit)),
          hitClass: String(hit?.className ?? ""),
          hitParentId: hit?.parentElement?.id ?? "",
        };
      });
      expect(hitResult.isBar).toBe(true);
      const barBox = await footerBar.boundingBox();
      expect(barBox).toBeTruthy();
      await page.mouse.move(
        barBox!.x + barBox!.width / 2,
        barBox!.y + barBox!.height / 2
      );
      await page.mouse.wheel(120, 0);
      await expect
        .poll(() => footerBar.evaluate((el) => el.scrollLeft))
        .toBeGreaterThan(0);
      const contentTransform = () =>
        table.evaluate((el) => el.parentElement!.style.transform);
      await expect
        .poll(contentTransform)
        .not.toContain("translate(0px)");
      await footerBar.evaluate((el) => {
        el.scrollLeft = 0;
      });
      await expect.poll(contentTransform).toContain("translate(0px)");

      await table.evaluate((el) => {
        const rect = el.getBoundingClientRect();
        const bottomDoc = rect.bottom + window.scrollY;
        window.scrollTo({
          top: bottomDoc - window.innerHeight + 80,
          behavior: "instant" as any,
        });
      });
      await expect
        .poll(() =>
          table.evaluate((el) => {
            const rect = el.getBoundingClientRect();
            const ft = el
              .querySelector("tfoot td")!
              .getBoundingClientRect();
            return Math.abs(ft.bottom - rect.bottom);
          })
        )
        .toBeLessThan(4);
      const settled = await table.evaluate((el) => {
        const footer = el
          .closest(".card")!
          .querySelector(".card-footer")!
          .getBoundingClientRect();
        return {
          tableBottom: el.getBoundingClientRect().bottom,
          footerTop: footer.top,
          footerBottom: footer.bottom,
          innerHeight: window.innerHeight,
        };
      });
      expect(settled.tableBottom).toBeLessThan(settled.innerHeight - 20);
      expect(settled.footerBottom).toBeLessThan(settled.innerHeight - 20);
      expect(Math.abs(settled.footerTop - settled.tableBottom)).toBeLessThan(8);
    }

    // Programmatic update.* keeps bar track and transform in sync.
    await frame.getByTestId("sticky-table-standalone-reset").click();
    await frame.getByTestId("sticky-table-standalone-half").click();
    await expect
      .poll(() => bar1.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(0);
    await expect
      .poll(() => content1.evaluate((el) => el.style.transform))
      .toContain("translate(-");

    // Native controlled bar portaled into the footer drives the same transform.
    const content2 = frame.locator("#stickyTablePortal-container");
    const bar2 = frame.locator(
      '[data-testid="sticky-table-portal-bar-slot"] [role="scrollbar"]'
    );
    await expect(bar2).toBeVisible();
    await bar2.evaluate((el) => {
      el.scrollLeft = 200;
    });
    await expect
      .poll(() => content2.evaluate((el) => el.style.transform))
      .not.toContain("translate(0px)");
    await expect
      .poll(() => content2.evaluate((el) => el.scrollLeft))
      .toBe(0);
  });

  test("bs6 ScrollContainer external mode portals the bar to its target", async ({
    page,
  }) => {
    const frame = await openStory(page, "bs6/containers/scroll-external");
    const viewport = frame.getByTestId("scroll-external-viewport");
    const target = frame.getByTestId("scroll-external-target");
    const bar = target.getByRole("scrollbar");
    await expect(bar).toBeVisible();
    await expect
      .poll(() => viewport.evaluate((el) => getComputedStyle(el).overflowX))
      .toBe("hidden");
    await expect
      .poll(() => viewport.evaluate((el) => getComputedStyle(el).scrollBehavior))
      .toBe("smooth");
    await expect
      .poll(() =>
        viewport.evaluate((el) => el.scrollWidth - el.clientWidth)
      )
      .toBeGreaterThan(100);

    await frame.getByTestId("scroll-external-next").click();
    await expect
      .poll(() => viewport.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(100);
    await expect
      .poll(() => bar.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(100);

    await bar.evaluate((el) => {
      el.scrollLeft = 420;
    });
    await expect
      .poll(() => viewport.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(300);
  });

  test("bs6 AioTable uses a detached scrollbar in its sticky footer", async ({
    page,
  }) => {
    const frame = await openStory(page, "bs6/tables/aio-table");
    await page.getByTestId("width-360").click();
    await expect
      .poll(
        async () =>
          (await page.getByTestId("preview-stage").boundingBox())?.width ?? 0
      )
      .toBeLessThanOrEqual(365);

    const viewport = frame.locator(".AioTable .ScrollContainer").first();
    await expect
      .poll(() =>
        viewport.evaluate((el) => el.scrollWidth - el.clientWidth)
      )
      .toBeGreaterThan(80);

    const footer = frame.locator('[id$="gridTableFooterControls"]');
    const bar = footer.getByRole("scrollbar");
    await expect(bar).toBeVisible();
    await expect
      .poll(() => viewport.evaluate((el) => getComputedStyle(el).overflowX))
      .toBe("hidden");

    await bar.evaluate((el) => {
      el.scrollLeft = 180;
    });
    await expect
      .poll(() => viewport.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(100);
  });

  test("konva examples render and respond to drawing, dragging and selection", async ({
    page,
  }) => {
    // Basic Shapes gallery renders a real canvas.
    const basicFrame = await openStory(page, "konva/examples/basic-shapes");
    await expect(basicFrame.locator("canvas").first()).toBeVisible();
    await expect(page.getByTestId("attributes-button")).toContainText(
      "Atributos (7)"
    );

    // Free Drawing: pointer strokes are added and cleared.
    const drawFrame = await openStory(page, "konva/examples/free-drawing");
    const drawCanvas = drawFrame.locator("canvas").first();
    await expect(drawCanvas).toBeVisible();
    const drawBox = await drawCanvas.boundingBox();
    expect(drawBox).toBeTruthy();
    await page.mouse.move(drawBox!.x + 60, drawBox!.y + 80);
    await page.mouse.down();
    await page.mouse.move(drawBox!.x + 170, drawBox!.y + 140, { steps: 5 });
    await page.mouse.up();
    await expect(drawFrame.getByTestId("konva-free-count")).toContainText(
      "1 stroke"
    );
    await drawFrame.getByTestId("konva-free-clear").click();
    await expect(drawFrame.getByTestId("konva-free-count")).toContainText(
      "0 strokes"
    );

    // Draggable: dragging the rectangle updates the status readout.
    const dragFrame = await openStory(page, "konva/examples/draggable");
    const dragCanvas = dragFrame.locator("canvas").first();
    const dragBox = await dragCanvas.boundingBox();
    expect(dragBox).toBeTruthy();
    await page.mouse.move(dragBox!.x + 80, dragBox!.y + 80);
    await page.mouse.down();
    await page.mouse.move(dragBox!.x + 180, dragBox!.y + 160, { steps: 5 });
    await page.mouse.up();
    await expect(dragFrame.getByTestId("konva-drag-status")).toContainText(
      "rect:"
    );

    // Transformer: clicking another shape selects it.
    const transformerFrame = await openStory(
      page,
      "konva/examples/transformer"
    );
    const transformerCanvas = transformerFrame.locator("canvas").first();
    const transformerBox = await transformerCanvas.boundingBox();
    expect(transformerBox).toBeTruthy();
    await page.mouse.click(
      transformerBox!.x + 320,
      transformerBox!.y + 120
    );
    await expect(
      transformerFrame.getByTestId("konva-transformer-status")
    ).toContainText("Selected: circle");
  });

  test("bs6 Modal dialog opens and closes with lifecycle events", async ({ page }) => {
    const frame = await openStory(page, "bs6/containers/modal");
    await frame.getByTestId("open-modal").click();
    await expect(frame.getByTestId("modal-dialog")).toBeVisible();
    await expect(
      page.locator('[data-testid="event-entry"][data-event-name="open.modalDemo"]')
    ).toBeVisible();

    await frame.getByTestId("close-modal").click();
    await expect(frame.getByTestId("modal-dialog")).toBeHidden();
    await expect(
      page
        .locator('[data-testid="event-entry"][data-event-name="close.modalDemo"]')
        .first()
    ).toBeVisible();
  });

  test("bs6 Drawer opens and closes", async ({ page }) => {
    const frame = await openStory(page, "bs6/containers/offcanvas");
    await frame.getByTestId("open-drawer").click();
    await expect(frame.getByTestId("drawer-dialog")).toBeVisible();
    await frame.getByTestId("close-drawer").click();
    await expect(frame.getByTestId("drawer-dialog")).toBeHidden();
  });

  test("bs6 Dropdown menu opens and selects an item", async ({ page }) => {
    const frame = await openStory(page, "bs6/containers/dropdown");
    await frame.getByTestId("toggle-dropdown").click();
    await expect(frame.getByRole("menuitem", { name: "Copy" })).toBeVisible();
    await frame.getByRole("menuitem", { name: "Copy" }).click();
    await expect(frame.getByTestId("dropdown-selected")).toContainText("Copy");
    await expect(
      page.locator('[data-testid="event-entry"][data-event-name="select.dropdownDemo"]')
    ).toBeVisible();
  });

  test("bs6 Tabs switches panes from the controlled prop", async ({ page }) => {
    const frame = await openStory(page, "bs6/containers/tabs");
    await expect(frame.getByTestId("tab-pane-overview")).toBeVisible();
    await frame.getByTestId("activate-tab-details").click();
    await expect(frame.getByTestId("tab-pane-details")).toBeVisible();
    await expect(frame.getByTestId("tabs-active-prop")).toContainText("details");
  });

  test("bs6 Field and Select emit change events and reflect updates", async ({
    page,
  }) => {
    let frame = await openStory(page, "bs6/fields/field");
    const input = frame.getByTestId("field-name");
    await input.fill("Ada Lovelace");
    await expect(frame.getByTestId("field-value-code")).toHaveText("Ada Lovelace");
    await expect(
      page.locator('[data-testid="event-entry"][data-event-name="change.name"]')
    ).toBeVisible();
    await frame.getByTestId("update-field").click();
    await expect(frame.getByTestId("field-value-code")).toHaveText("Grace Hopper");

    frame = await openStory(page, "bs6/fields/select");
    await frame.getByTestId("update-select").click();
    await expect(frame.getByTestId("select-value-code")).toHaveText("admin");
    await expect(
      page.locator('[data-testid="event-entry"][data-event-name="update.role"]')
    ).toBeVisible();
  });

  test("bs6 Navigation toggle emits change event", async ({ page }) => {
    const frame = await openStory(page, "bs6/navigation/navigation");
    await expect(frame.getByTestId("story-navigation")).toBeVisible();
    await frame.getByTestId("nav-toggle").click();
    await expect(frame.getByTestId("navigation-open")).toBeVisible();
  });

  test("bs6 AioTable supports pagination, selection, column toggle, filters and states", async ({
    page,
  }) => {
    const frame = await openStory(page, "bs6/tables/aio-table");
    await expect(frame.getByTestId("story-aio-table")).toBeVisible();

    await expect(frame.getByTestId("aio-page-info")).toContainText("Página 1 /");
    await frame.getByTestId("aio-page-next").click();
    await expect(frame.getByTestId("aio-page-info")).toContainText("Página 2 /");

    await frame.getByTestId("aio-select-all").click();
    await expect(frame.getByTestId("aio-selected-count")).toHaveText("Seleccionados: 10");
    await frame.getByTestId("aio-select-clear").click();
    await expect(frame.getByTestId("aio-selected-count")).toHaveText("Seleccionados: 0");

    await frame.getByTestId("aio-search").fill("Monitor");
    await expect(frame.getByTestId("aio-last-request")).toContainText("Monitor");

    await frame.getByTestId("aio-mode-empty").click();
    await expect(frame.getByTestId("aio-mock-mode")).toHaveAttribute(
      "data-mode",
      "empty"
    );
    await expect(frame.getByTestId("aio-status-empty")).toBeVisible();
    await frame.getByTestId("aio-mode-error").click();
    await expect(frame.getByTestId("aio-status-error")).toBeVisible();
    await frame.getByTestId("aio-mode-normal").click();
    await expect(frame.getByTestId("aio-status-badge").first()).toBeVisible();
  });

  test("bs6 field primitives keep joins, single addons, button states and JSON editing", async ({
    page,
  }) => {
    let frame = await openStory(page, "bs6/fields/range");
    const range = await frame.locator(".dbl-field-range").evaluate((group) => {
      const children = Array.from(group.children).map((child) => {
        const el = child as HTMLElement;
        const style = getComputedStyle(el);
        return {
          tag: el.tagName,
          cls: el.className,
          radius: [
            style.borderStartStartRadius,
            style.borderStartEndRadius,
            style.borderEndStartRadius,
            style.borderEndEndRadius,
          ],
          height: Math.round(el.getBoundingClientRect().height),
        };
      });
      return { children };
    });
    expect(range.children.map((c) => c.tag)).toEqual(["INPUT", "SPAN", "INPUT"]);
    expect(range.children[0].radius[1]).toBe("0px");
    expect(range.children[1].height).toBe(range.children[0].height);
    expect(range.children[2].radius[0]).toBe("0px");
    await expect(frame.locator(".dbl-field-range label")).toHaveCount(0);

    frame = await openStory(page, "bs6/fields/group");
    await expect(frame.locator(".input-group .input-group-text")).toHaveCount(2);
    await expect(frame.locator(".dbl-field-extra")).toHaveCount(0);

    frame = await openStory(page, "bs6/fields/file-button");
    const outerButton = await frame
      .locator(".FileButtonField")
      .evaluate((el) => ({ hasBtn: el.classList.contains("btn") }));
    expect(outerButton.hasBtn).toBe(false);
    const innerButton = frame.locator(".dbl-field-filebutton");
    await expect(innerButton).toHaveClass(/\bbtn\b/);
    await expect(innerButton).toHaveClass(/theme-primary/);
    await frame.locator('input[type="file"]').setInputFiles({
      name: "avatar.png",
      mimeType: "image/png",
      buffer: Buffer.from("png"),
    });
    await expect(frame.locator(".dbl-field-filebutton-content")).toContainText("Change file");
    await expect(frame.getByTestId("file-button-value-code")).toContainText("avatar.png");

    frame = await openStory(page, "bs6/fields/radio");
    await expect(frame.locator("input.btn-check")).toHaveCount(0);
    const buttonOptions = frame.locator("label.btn-check");
    await expect(buttonOptions).toHaveCount(3);
    const hiddenInput = await buttonOptions
      .first()
      .locator('input[type="radio"]')
      .evaluate((input) => {
        const rect = input.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      });
    expect(hiddenInput.width).toBeLessThanOrEqual(1);
    expect(hiddenInput.height).toBeLessThanOrEqual(1);
    const alignment = await frame
      .locator(".RadioField .dbl-field-options-inline .dbl-field-option")
      .first()
      .evaluate((option) => {
        const input = option.querySelector("input")!.getBoundingClientRect();
        const label = option.querySelector("label")!.getBoundingClientRect();
        return {
          inputCenter: input.top + input.height / 2,
          labelCenter: label.top + label.height / 2,
        };
      });
    expect(Math.abs(alignment.inputCenter - alignment.labelCenter)).toBeLessThan(3);

    frame = await openStory(page, "bs6/fields/json-editor");
    const jsonInput = frame.getByTestId("json-editor-input");
    await jsonInput.fill('{"broken":');
    await expect(frame.locator(".dbl-json-editor-status")).toHaveText("JSON inválido");
    await expect(jsonInput).toHaveClass(/is-invalid/);
    await jsonInput.fill('{"b":2,"a":1}');
    await expect(frame.locator(".dbl-json-editor-status")).toHaveText("JSON válido");
    await frame.getByRole("button", { name: "Formatear" }).click();
    await expect(jsonInput).toHaveValue('{\n  "b": 2,\n  "a": 1\n}');
    await frame.getByTestId("update-json").click();
    await expect(jsonInput).toHaveValue(/"updated":/);
    await expect(frame.getByTestId("json-editor-value-code")).toContainText("updated");
  });

  test("bs6 navigation, panel and table filters render and interact", async ({ page }) => {
    let frame = await openStory(page, "bs6/navigation/navigation");
    const navIcons = await frame.locator(".Navigation svg.Icons").evaluateAll((icons) =>
      icons
        .filter((icon) => {
          const el = icon as Element;
          return (
            el.closest(".nav-link") &&
            !el.closest(".collapse:not(.show)")
          );
        })
        .map((icon) => {
          const rect = icon.getBoundingClientRect();
          return { width: rect.width, height: rect.height };
        })
    );
    expect(navIcons.length).toBeGreaterThan(0);
    navIcons.forEach((icon) => {
      expect(icon.width).toBeGreaterThan(4);
      expect(icon.width).toBeLessThan(24);
      expect(icon.height).toBeLessThan(24);
    });

    frame = await openStory(page, "bs6/navigation/card-list-navigation");
    await expect(frame.locator(".CardListNavigation .Icons.src-error")).toHaveCount(0);
    const chevron = await frame
      .locator(".CardListNavigation .list-group-item-action .Icons")
      .last()
      .evaluate((icon) => icon.getBoundingClientRect().width);
    expect(chevron).toBeGreaterThan(4);
    expect(chevron).toBeLessThan(24);

    frame = await openStory(page, "bs6/navigation/menu-item");
    const widths = await frame
      .locator('[data-testid^="menu-item-"]')
      .evaluateAll((nodes) =>
        nodes
          .filter((node) => node.querySelector(".MenuItem"))
          .map((node) => node.getBoundingClientRect().width)
      );
    expect(widths.length).toBe(3);
    widths.forEach((width) => expect(width).toBeGreaterThan(30));

    frame = await openStory(page, "bs6/containers/panel");
    const panel = frame.locator(".PanelContainer");
    await expect(panel).toHaveClass(/close/);
    await panel.hover();
    await expect(panel).toHaveClass(/expanded/);
    await expect(frame.locator(".panel-menu-label").first()).toBeVisible();
    await expect
      .poll(() => panel.evaluate((el) => el.getBoundingClientRect().width))
      .toBeGreaterThanOrEqual(200);
    const box = await panel.boundingBox();
    expect(box).toBeTruthy();
    for (let i = 0; i < 6; i += 1) {
      await page.mouse.move(box!.x + box!.width - 4 - (i % 2), box!.y + 120 + (i % 3));
      await page.waitForTimeout(40);
    }
    await expect(panel).toHaveClass(/expanded/);
    await page.mouse.move(10, 500);
    await expect(panel).toHaveClass(/close/, { timeout: 2000 });

    frame = await openStory(page, "bs6/tables/table");
    await frame.locator(".Action.search").first().click();
    const tableFilter = frame.locator(".dbl-table-filter-floating");
    await expect(tableFilter).toBeVisible();
    const tableFilterBox = await tableFilter.boundingBox();
    expect(tableFilterBox!.width).toBeGreaterThanOrEqual(220);
    expect(tableFilterBox!.x).toBeGreaterThan(40);
    await tableFilter.locator('input[name="filters.name"]').fill("Ana");
    await expect(frame.locator("tbody tr")).toHaveCount(1);

    frame = await openStory(page, "bs6/tables/aio-table");
    const aioSearchBox = await frame.getByTestId("aio-search").boundingBox();
    expect(aioSearchBox!.width).toBeGreaterThan(200);
    await frame.locator(".Action.search").first().click();
    const aioFilter = frame.locator(".dbl-table-filter-floating");
    await expect(aioFilter).toBeVisible();
    const aioFilterBox = await aioFilter.boundingBox();
    expect(aioFilterBox!.width).toBeGreaterThanOrEqual(220);
    await aioFilter.locator('input[name="filters.name"]').fill("Monitor");
    await expect(frame.getByTestId("aio-last-request")).toContainText("Monitor");
  });

  test("cms components navigate, render children once, style calendar hours and gap cards", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const onPageError = (error: Error) => pageErrors.push(error.message);
    page.on("pageerror", onPageError);

    let frame = await openStory(page, "cms/components/articles-list");
    await frame.locator(".stretched-link").first().click();
    await expect(frame.getByTestId("article-view-content")).toContainText(
      "Primer artículo"
    );
    await frame.getByText("Regresar").click();
    await expect(frame.getByTestId("article-view-content")).toHaveCount(0);

    frame = await openStory(page, "cms/components/blog-post");
    await expect(
      frame.getByText("Contenido inyectado como children dentro del artículo.")
    ).toHaveCount(1);

    frame = await openStory(page, "cms/components/calendar-field");
    await frame.locator(".react-calendar__tile:not(:disabled)").nth(2).click();
    const hours = frame.locator(".calendarField-hours");
    await expect(hours).toBeVisible();
    const hoursStyle = await hours.evaluate((el) => {
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return {
        backgroundColor: style.backgroundColor,
        borderStyle: style.borderTopStyle,
        width: rect.width,
      };
    });
    expect(hoursStyle.backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
    expect(hoursStyle.borderStyle).not.toBe("none");
    expect(hoursStyle.width).toBeGreaterThanOrEqual(220);

    frame = await openStory(page, "cms/components/card-navigation");
    const cards = await frame
      .locator(".card-navigation-item")
      .evaluateAll((nodes) =>
        nodes.map((node) => {
          const rect = node.getBoundingClientRect();
          return {
            x: rect.x,
            y: rect.y,
            width: rect.width,
            height: rect.height,
            className: node.className,
          };
        })
      );
    expect(cards.length).toBe(3);
    expect(cards[1].x).toBeGreaterThan(cards[0].x + cards[0].width + 4);
    expect(
      await frame.locator(".GridContainer").first().evaluate((el) =>
        el.className.includes("$props/")
      )
    ).toBe(false);

    frame = await openStory(page, "cms/components/cms-template");
    const templateRoot = frame.locator(".CmsTemplate");
    await expect(templateRoot.locator(".alert.alert-secondary")).toContainText(
      "CmsTemplate con view personalizada"
    );
    await expect(templateRoot).toContainText("Slot de children.");
    await expect(templateRoot).not.toContainText("divalert");

    page.off("pageerror", onPageError);
    expect(pageErrors).toEqual([]);
  });

  test("floating toggle closes, youtube ratio sizes the iframe and konva drag persists", async ({
    page,
  }) => {
    let frame = await openStory(page, "floating/components/floating-container");
    const floatingContent = frame.getByTestId("floating-content");
    await expect(floatingContent).toHaveCount(0);
    await frame.getByTestId("floating-toggle").click();
    await expect(floatingContent).toBeVisible();
    await frame.getByTestId("floating-toggle").click();
    await expect(floatingContent).toHaveCount(0);
    await frame.getByTestId("floating-toggle").click();
    await expect(floatingContent).toBeVisible();

    frame = await openStory(page, "youtube/components/youtube-video");
    const readDimensions = () =>
      frame.locator(".ProportionalContainer").evaluate((el) => {
        const container = el.getBoundingClientRect();
        const iframeNode = el.querySelector("iframe");
        if (!iframeNode) return null;
        const iframe = iframeNode.getBoundingClientRect();
        return {
          containerWidth: container.width,
          containerHeight: container.height,
          iframeWidth: iframe.width,
          iframeHeight: iframe.height,
        };
      });
    await expect(frame.locator(".ProportionalContainer iframe")).toBeVisible();
    const initial = (await readDimensions())!;
    expect(initial).toBeTruthy();
    expect(Math.abs(initial.iframeHeight - initial.containerHeight)).toBeLessThan(2);
    expect(Math.abs(initial.iframeWidth - initial.containerWidth)).toBeLessThan(2);
    await page.getByTestId("attributes-button").click();
    await page.getByTestId("attribute-ratio").fill("0.25");
    await expect
      .poll(async () => (await readDimensions())?.containerHeight ?? 999)
      .toBeLessThan(180);
    await expect(frame.locator(".ProportionalContainer iframe")).toBeVisible();
    const resized = (await readDimensions())!;
    expect(resized).toBeTruthy();
    expect(Math.abs(resized.iframeHeight - resized.containerHeight)).toBeLessThan(2);
    expect(Math.abs(resized.iframeWidth - resized.containerWidth)).toBeLessThan(2);
    await page.getByTestId("attributes-close").click();

    frame = await openStory(page, "konva/examples/draggable");
    const canvas = frame.locator("canvas").first();
    await expect(canvas).toBeVisible();
    const box = await canvas.boundingBox();
    expect(box).toBeTruthy();
    const pixelAt = (x: number, y: number) =>
      canvas.evaluate(
        (node, point) => {
          const canvasNode = node as HTMLCanvasElement;
          const context = canvasNode.getContext("2d")!;
          return Array.from(
            context.getImageData(point.x, point.y, 1, 1).data
          );
        },
        { x, y }
      );
    const startPixel = await pixelAt(68, 74);
    expect(startPixel[2]).toBeGreaterThan(200);
    await page.mouse.move(box!.x + 68, box!.y + 74);
    await page.mouse.down();
    await page.mouse.move(box!.x + 180, box!.y + 130, { steps: 8 });
    await page.mouse.up();
    await expect(frame.getByTestId("konva-drag-status")).toContainText("rect:");
    const dragStatus = await frame.getByTestId("konva-drag-status").innerText();
    expect(dragStatus).not.toContain("x=48, y=54");
    await page.waitForTimeout(150);
    const oldPixel = await pixelAt(68, 74);
    const newPixel = await pixelAt(180, 130);
    expect(oldPixel[0]).toBeGreaterThan(200);
    expect(newPixel[0]).toBeLessThan(80);
    expect(newPixel[2]).toBeGreaterThan(200);
  });

  test("editor TemplateEditor supports variables, media upload, source mode, updates and field validation", async ({
    page,
  }) => {
    const frame = await openStory(page, "editor/components/template-editor");
    const editor = frame.locator(".ProseMirror");
    await expect(editor).toBeVisible();
    await expect(frame.locator(".dbl-template-variable")).toHaveCount(4);
    await expect(frame.getByTestId("templateDemo-variable-customer_name")).toBeVisible();

    await frame.getByTestId("templateDemo-variable-support_email").click();
    await expect(frame.locator(".dbl-template-variable")).toHaveCount(5);
    await expect(frame.getByTestId("template-editor-last-variable")).toContainText(
      "support_email"
    );
    await expect(frame.getByTestId("template-editor-html")).toContainText(
      "{customer_name}"
    );

    // Media upload via hidden file input triggers progress/end events and inserts image.
    await frame.getByTestId("templateDemo-media-input").setInputFiles({
      name: "banner.png",
      mimeType: "image/png",
      buffer: Buffer.from("89504e470d0a1a0a", "hex"),
    });
    await expect(frame.getByTestId("templateDemo-upload-status")).toContainText(
      "Media cargada: banner.png"
    );
    await expect(editor.locator("img:not(.ProseMirror-separator)")).toHaveCount(1);
    await expect(frame.getByTestId("template-editor-upload-log")).toContainText(
      "progress 25%"
    );
    await expect(
      page.locator(
        '[data-testid="event-entry"][data-event-name="upload.end.templateDemo"]'
      )
    ).toBeVisible();

    // HTML source mode preserves clean {variables} and updates the visual editor.
    await frame.getByTestId("templateDemo-toolbar-source").click();
    const source = frame.getByTestId("templateDemo-source");
    await expect(source).toBeVisible();
    const sourceHtml = await source.inputValue();
    expect(sourceHtml).toContain("{customer_name}");
    expect(sourceHtml).not.toContain("data-dbl-variable");
    await source.fill("<p>Hola {customer_name} desde source</p>");
    await frame.getByTestId("templateDemo-toolbar-source").click();
    await expect(editor).toContainText("desde source");

    // Basic HTML formatting: select content and toggle bold from the toolbar.
    await editor.click();
    await page.keyboard.press("Control+A");
    await frame.getByTestId("templateDemo-toolbar-bold").click();
    await expect(editor.locator("strong").first()).toBeVisible();

    await frame.getByTestId("template-editor-update").click();
    await expect(editor).toContainText("Pedido actualizado");
    await expect(frame.getByTestId("template-editor-update-count")).toContainText(
      "Updates: 1"
    );

    const fieldFrame = await openStory(
      page,
      "editor/components/template-editor-field"
    );
    await expect(fieldFrame.locator(".dbl-template-field-label")).toContainText(
      "Email body"
    );
    await expect(fieldFrame.locator(".dbl-template-variable")).toHaveCount(2);
    const fieldEditor = fieldFrame.locator(".ProseMirror");
    await fieldFrame.getByTestId("template-field-update").click();
    await expect(fieldFrame.getByTestId("template-field-value")).toContainText(
      "actualizamos tu pedido"
    );
    await expect(fieldEditor).toContainText("actualizamos tu pedido");
    await fieldEditor.click();
    await page.keyboard.press("Control+A");
    await page.keyboard.press("Backspace");
    await expect(fieldFrame.locator(".dbl-template-field-error")).toContainText(
      "El template es requerido"
    );
    await expect(fieldFrame.getByTestId("template-field-invalid")).toContainText(
      "true"
    );
  });

  test("design system Bootswatch gallery switches themes and exercises new BS6 components", async ({
    page,
  }) => {
    const frame = await openStory(page, "design-system/bootswatch/components");
    await expect(frame.getByTestId("bootswatch-gallery")).toBeVisible();
    await expect(frame.getByTestId("bootswatch-current-theme")).toHaveText(
      "Flatly"
    );
    await expect(
      frame.locator('link[data-dbl-bootswatch-theme="flatly"]')
    ).toHaveCount(1);

    await frame
      .getByTestId("bootswatch-theme-select")
      .selectOption("darkly");
    await expect(frame.getByTestId("bootswatch-current-theme")).toHaveText(
      "Darkly"
    );
    await expect(
      frame.getByTestId("bootswatch-gallery")
    ).toHaveAttribute("data-theme", "darkly");
    await expect(
      frame.locator('link[data-dbl-bootswatch-theme="darkly"]')
    ).toHaveCount(1);
    await expect(frame.locator("link[data-dbl-bootswatch-theme]")).toHaveCount(1);

    const otp = frame.getByTestId("bwOtp-otp-input");
    await otp.click();
    await page.keyboard.type("123456");
    await expect(otp).toHaveValue("123456");
    await expect(frame.locator('[data-testid="bwOtp-otp"] .otp-slot-filled')).toHaveCount(6);

    const language = frame.getByTestId("bwLanguage-combobox-input");
    await language.click();
    await expect(frame.getByTestId("bwLanguage-combobox-menu")).toHaveClass(/show/);
    await frame.getByTestId("bwLanguage-combobox-option-fr").click();
    await expect(language).toHaveValue("French");

    await expect(
      frame.locator('[data-testid="bwInterests-combobox"] .chip')
    ).toHaveCount(2);
    await frame.getByTestId("bwInterests-combobox-input").click();
    await frame.getByTestId("bwInterests-combobox-option-music").click();
    await expect(
      frame.locator('[data-testid="bwInterests-combobox"] .chip')
    ).toHaveCount(3);

    await frame.getByTestId("bwDepartureDate-datepicker-toggle").click();
    await expect(frame.locator('[data-vc="calendar"]:visible').first()).toBeVisible();
    await page.keyboard.press("Escape");

    const password = frame.getByTestId("bwPasswordStrength-password-input");
    await password.fill("Aa1!strongpass");
    await expect(frame.getByTestId("bwPasswordStrength-strength-text")).toHaveText(
      "Good"
    );
    await expect(
      frame.getByTestId("bwPasswordStrength-strength")
    ).toHaveAttribute("data-bs-strength", "good");

    // Nav overflow initializes the BS6 NavOverflow plugin: items move into
    // the More menu and the preview never gets horizontal scroll.
    const overflow = frame.locator(".nav-overflow");
    await expect(overflow).toHaveClass(/nav-overflow-initialized/);
    await expect
      .poll(async () =>
        overflow.locator('[data-bs-nav-overflow="true"]').count()
      )
      .toBeGreaterThan(0);
    await expect(overflow.locator(".nav-overflow-toggle")).toBeVisible();
    await overflow.locator(".nav-overflow-toggle").click();
    await expect(overflow.locator(".nav-overflow-menu")).toHaveClass(/show/);
    await expect(overflow.locator(".nav-overflow-menu")).toBeVisible();
    await expect(
      overflow.locator(".nav-overflow-menu .menu-item").first()
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect
      .poll(async () =>
        frame.locator("html").evaluate((el) => el.scrollWidth - el.clientWidth)
      )
      .toBeLessThanOrEqual(1);

    // Tooltips and popovers are initialized through their BS6 plugins.
    const tooltipTrigger = frame.locator('[data-bs-toggle="tooltip"]').first();
    await tooltipTrigger.scrollIntoViewIfNeeded();
    await tooltipTrigger.hover();
    await expect(frame.locator(".tooltip.show")).toBeVisible();
    await expect(frame.locator(".tooltip.show .tooltip-inner")).toContainText(
      "Tooltip on left"
    );
    const popoverTrigger = frame.locator('[data-bs-toggle="popover"]').first();
    await popoverTrigger.click();
    await expect(frame.locator(".popover.show")).toBeVisible();
    await expect(frame.locator(".popover.show .popover-header")).toHaveText(
      "Popover title"
    );
    await popoverTrigger.click();
    await expect(frame.locator(".popover.show")).toHaveCount(0);

    await frame.locator(".Chip.bwChipDismiss .chip-dismiss").click();
    await expect(frame.locator(".Chip.bwChipDismiss")).toHaveCount(0);
    await expect(frame.locator(".AvatarGroup.bwAvatarStack .avatar")).toHaveCount(4);
    await frame
      .locator(".Stepper.bwStepperBasic .stepper-item")
      .nth(3)
      .click();
    await expect(
      page.locator('[data-testid="event-entry"][data-event-name="select.bwStepperBasic"]')
    ).toBeVisible();
  });

  test("bs6 new field stories cover ComboboxField, DatepickerField, OTPInputField and PasswordStrengthField", async ({
    page,
  }) => {
    let frame = await openStory(page, "bs6/fields/combobox");
    const comboInput = frame.getByTestId("comboboxDemo-combobox-input");
    await comboInput.click();
    await expect(frame.getByTestId("comboboxDemo-combobox-menu")).toHaveClass(/show/);
    await frame.getByTestId("comboboxDemo-combobox-option-fr").click();
    await expect(frame.getByTestId("combobox-value")).toContainText("fr");
    await frame.getByTestId("combobox-update").click();
    await expect(frame.getByTestId("combobox-multi-value")).toContainText("music");

    frame = await openStory(page, "bs6/fields/datepicker");
    await frame.getByTestId("datepicker-set-single").click();
    await expect(frame.getByTestId("datepicker-value")).toContainText("2026-12-31");
    await frame.getByTestId("datepickerDemo-datepicker-toggle").click();
    await expect(frame.locator('[data-vc="calendar"]:visible').first()).toBeVisible();
    await page.keyboard.press("Escape");
    await frame.getByTestId("datepicker-set-range").click();
    await expect(frame.getByTestId("datepicker-value")).toContainText("2026-02-28");

    frame = await openStory(page, "bs6/fields/otp-input");
    const otpInput = frame.getByTestId("otpDemo-otp-input");
    await otpInput.click();
    await page.keyboard.type("654321");
    await expect(otpInput).toHaveValue("654321");
    await expect(frame.getByTestId("otp-value")).toContainText("654321");
    await expect(frame.getByTestId("otp-complete")).toContainText("654321");

    frame = await openStory(page, "bs6/fields/password-strength");
    await frame
      .getByTestId("strengthDemo-password-input")
      .fill("Aa1!strongpass");
    await expect(
      frame.getByTestId("strengthDemo-strength-text")
    ).toHaveText("Good");
    await expect(
      frame.getByTestId("password-strength-level")
    ).toContainText('"strength":"good"');
  });
});
