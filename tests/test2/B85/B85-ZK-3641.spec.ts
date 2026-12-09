import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3641Test.scala.
ignoreBrowsers("ios");
test("B85-ZK-3641", async ({ page }) => {
	// in iOS the autohide is broken, but it's okay since it won't block popups
	await runZTL();
	const iframe = page.locator("zk=.z-iframe");
	const testIframeVisible = async (wgt: Locator) => {
		await wgt.click();
		await expect(iframe).toHaveCSS("visibility", "hidden");
		await page.locator("zk=.z-label").first().click(); // the instructions
		await expect(iframe).toHaveCSS("visibility", "visible"); // the popup has closed
	};
	await testIframeVisible(page.locator("zk=.z-datebox-button"));
	await testIframeVisible(page.locator("zk=.z-chosenbox"));
	await testIframeVisible(page.locator("zk=.z-colorbox"));
});
