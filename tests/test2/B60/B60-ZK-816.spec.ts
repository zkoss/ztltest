import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_816Test.scala.
ignoreBrowsers("ios,android");
test("B60-ZK-816", async ({ page }) => {
	await runZTL();
	const tooltips = page.locator("zk=.z-popup:contains(this is tool tip)");
	await page.locator("zk=.z-label:contains(new label):eq(2)").hover({ position: { x: 2, y: 2 } }); // "new label"
	await expect(tooltips.nth(0)).toBeVisible();
	// x 1, left of the first tooltip, which opens at the pointer and covers the rest of the label
	await page.locator("zk=.z-label:contains(new label):eq(3)").hover({ position: { x: 1, y: 2 } }); // "new label 2"
	await expect(tooltips.nth(1)).toBeVisible();
});
