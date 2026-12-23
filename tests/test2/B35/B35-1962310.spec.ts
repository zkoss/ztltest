import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_1962310Test.scala.
test("B35-1962310", async ({ page }) => {
	await runZTL();
	const items = page.locator("zk=@listitem");
	const focus = page.locator("zk=@listbox .z-focus-a"); // the Listbox's keyboard focus anchor
	await page.locator("zk=.z-listitem-selected").click();
	await expect(items.nth(0)).toContainClass("z-listitem-selected");
	await focus.press("ArrowDown");
	await expect(items.nth(1)).toContainClass("z-listitem-selected");
	await focus.press("ArrowDown");
	await expect(items.nth(2)).toContainClass("z-listitem-selected");
	await focus.press("ArrowUp");
	await expect(items.nth(1)).toContainClass("z-listitem-selected");
});
