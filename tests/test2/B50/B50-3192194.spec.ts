import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3192194Test.scala.
test("B50-3192194", async ({ page }) => {
	await runZTL();
	const button = page.locator("zk=@button").first(); // "show current selection", not the alert's
	const alert = page.locator('zk=@window[title="ZK Test"]'); // ZK's alert
	await button.click();
	await expect(alert.locator("zk=@label")).toHaveText("[David]");
	await alert.locator("zk=@button").click();
	await page.locator("zk=$combobox").locator("zkn=btn").click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await page.locator("zk=@comboitem:eq(2)").click();
	await button.click();
	await expect(page.locator("zk=.z-window-highlighted @label")).toHaveText("[Steven]");
});
