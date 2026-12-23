import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3702Test.scala.
ignoreBrowsers("ios,android");
test("B85-ZK-3702", async ({ page }) => {
	await runZTL();
	const real = page.locator("zk=@combobox").locator("zkn=real"); // its input
	const content = page.locator("zk=.z-combobox-content");
	await real.focus();
	await real.press("Space");
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click elsewhere during it can be lost
	await expect(content).toBeVisible();
	await page.locator("body").click();
	await real.focus();
	await real.press("Control");
	await waitResponse(); // the check below must see a popup the key would open
	await expect(content).toBeHidden();
});
