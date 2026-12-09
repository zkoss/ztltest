import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3583Test.scala.
ignoreBrowsers("ios,android");
test("B85-ZK-3583", async ({ page }) => {
	await runZTL();
	const popup = page.locator("zk=.z-popup");
	await expect(popup).toHaveCount(0);

	await page.locator("zk=.z-div").nth(1).hover(); // "disabled button tooltip"
	await expect(popup).toHaveCount(1);

	await page.locator("zk=.z-button").hover(); // "disabled", in the tooltip
	await page.waitForTimeout(1000); // the tooltip must stay open while the pointer is on the disabled button
	await expect(popup).toHaveCSS("display", "block");
});
