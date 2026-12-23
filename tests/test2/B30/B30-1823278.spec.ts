import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1823278Test.scala.
test("B30-1823278", async ({ page }) => {
	await runZTL();
	const listbox = page.locator("zk=$listbox");
	const focus = listbox.locator("zk=.z-focus-a"); // its keyboard focus anchor
	const body = listbox.locator("zkn=body"); // its scrolling area
	await page.locator("zk=.z-listitem:eq(0)").click();
	for (let i = 0; i < 15; i++) await focus.press("ArrowDown");
	await expect(prop(body, "scrollTop"), "Times of pressing Down: 15, scrollTop: ").toBeGreaterThan(150);
	for (let i = 0; i < 15; i++) await focus.press("ArrowUp");
	await expect(prop(body, "scrollTop"), "Times of pressing Down: 15, scrollTop: ").toBeLessThan(3);
});
