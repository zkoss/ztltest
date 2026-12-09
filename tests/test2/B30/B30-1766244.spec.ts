import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1766244Test.scala.
test("B30-1766244", async ({ page }) => {
	await runZTL();
	const grid = page.locator("zk=$grid");
	const body = grid.locator("zkn=body"); // its scrolling area
	const cb = page.locator("zk=$cb");
	const btn = cb.locator("zkn=btn"); // its drop-down button
	const offset1x = await measure(cb, "offsetLeft");
	const offset1y = await measure(cb, "offsetTop");
	const offset2x = await measure(btn, "offsetLeft");
	const offset2y = await measure(btn, "offsetTop");
	await body.hover();
	await page.mouse.wheel(0, 20);
	await expect(measure(body, "scrollTop")).toBe(20); // the scroll has finished
	await expect(measure(cb, "offsetLeft")).toBe(offset1x);
	await expect(measure(btn, "offsetLeft")).toBe(offset2x);
	await expect(measure(cb, "offsetTop")).toBe(offset1y - 20);
	await expect(measure(btn, "offsetTop")).toBe(offset2y - 20);
	await body.hover();
	await page.mouse.wheel(0, -20);
	await expect(measure(body, "scrollTop")).toBe(0); // the scroll has finished
	await expect(measure(cb, "offsetLeft")).toBe(offset1x);
	await expect(measure(cb, "offsetTop")).toBe(offset1y);
	await expect(measure(btn, "offsetLeft")).toBe(offset2x);
	await expect(measure(btn, "offsetTop")).toBe(offset2y);
});
