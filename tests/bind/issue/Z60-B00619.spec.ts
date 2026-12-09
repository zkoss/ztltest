import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/issue/Z60_B00619Test.scala.
test("Z60-B00619", async ({ page }) => {
	await runZTL(`<include src="/bind/issue/B00619.zul"/>`);
	const listbox = page.locator("zk=$listbox");
	const tabbox = page.locator("zk=$tabbox");
	const taba = page.locator("zk=$taba");
	const tabb = page.locator("zk=$tabb");
	const tabc = page.locator("zk=$tabc");
	await expect(attr(listbox, "selectedIndex")).toBe(1);
	await expect(attr(tabbox, "selectedIndex")).toBe(1);
	await expect(taba).not.toContainClass("z-tab-selected");
	await expect(tabb).toContainClass("z-tab-selected");
	await expect(tabc).not.toContainClass("z-tab-selected");
	await page.locator("zk=$itema").click();
	await expect(page.locator("zk=$msg")).toHaveText("tabA"); // the click's change has arrived
	await expect(attr(listbox, "selectedIndex")).toBe(0);
	await expect(attr(tabbox, "selectedIndex")).toBe(0);
	await expect(taba).toContainClass("z-tab-selected");
	await expect(tabb).not.toContainClass("z-tab-selected");
	await expect(tabc).not.toContainClass("z-tab-selected");
	await tabc.click();
	await expect(attr(listbox, "selectedIndex")).toBe(2);
	await expect(attr(tabbox, "selectedIndex")).toBe(2);
	await expect(taba).not.toContainClass("z-tab-selected");
	await expect(tabb).not.toContainClass("z-tab-selected");
	await expect(tabc).toContainClass("z-tab-selected");
});
