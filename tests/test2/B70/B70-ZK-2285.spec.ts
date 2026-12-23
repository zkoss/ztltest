import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2285Test.scala.
ignoreBrowsers("ios,android");
ignoreBrowsers("safari", "WebKit gives a list box's options no box of their own, so Playwright can't click one");
test("B70-ZK-2285", async ({ page }) => {
	await runZTL();
	// unsupport opera and safari
	await page.locator("zk=.z-option:contains(test4)").click();
	await page.locator("zk=.z-option:contains(test4)").press("Shift+ArrowDown");
	await page.locator("zk=.z-option:contains(test5)").press("Shift+ArrowDown");
	await page.locator("zk=.z-option:contains(test6)").press("Shift+ArrowDown");
	await page.locator("zk=.z-option:contains(test7)").press("Shift+ArrowDown");

	await page.locator("zk=@button").click();

	await expect(
		evaluateWidget(page.locator("zk=$lb"), (w) => w._selItems.length),
		"4 items in listbox should be selected.",
	).toBe(4);
});
