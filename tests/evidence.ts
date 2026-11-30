import { Page, Locator } from "@playwright/test";

// draw a red box over the target element, then take a full-page screenshot
export async function shoot(page: Page, locator: Locator, name: string) {
  await locator.scrollIntoViewIfNeeded();
  const box = await locator.boundingBox();
  if (box) {
    await page.evaluate(
      ({ x, y, w, h }) => {
        const el = document.createElement("div");
        el.id = "__evidence_box__";
        Object.assign(el.style, {
          position: "absolute",
          left: x + window.scrollX + "px",
          top: y + window.scrollY + "px",
          width: w + "px",
          height: h + "px",
          border: "3px solid red",
          boxShadow: "0 0 0 3px rgba(255,0,0,0.25)",
          zIndex: "2147483647",
          pointerEvents: "none",
        });
        document.body.appendChild(el);
      },
      { x: box.x, y: box.y, w: box.width, h: box.height }
    );
  }
  await page.waitForTimeout(150);
  await page.screenshot({ path: `evidence/${name}.png`, fullPage: true });
  await page.evaluate(() => document.getElementById("__evidence_box__")?.remove());
}
