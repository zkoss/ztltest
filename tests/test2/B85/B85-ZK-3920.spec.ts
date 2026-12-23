import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3920Test.scala.
ignoreBrowsers("ios,android");
test("B85-ZK-3920", async ({ page }) => {
	// since mobile will always have a scrollbar, and default to be invisible, so we ignore them
	await runZTL();
	const lb = page.locator("zk=@listbox");
	const lbbody = lb.locator("zkn=body"); // its scrolling area
	await verScroll(lb, 100);
	await page.locator("zk=@listitem:contains(item 2-5)").click();
	await verScroll(lb, 0);
	await page.locator("zk=.z-listgroup-icon").nth(1).click(); // group 2's icon
	await expect(hasVScrollbar(lbbody)).toBe(false);
});
