import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1852895Test.scala.
test("B30-1852895", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-combobox").locator("zkn=btn").click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await page.locator("zk=.z-comboitem:eq(0)").click();
	await page.locator("zk=.z-button").click();
	await expect(getZKLog()).toContain("1");
});
