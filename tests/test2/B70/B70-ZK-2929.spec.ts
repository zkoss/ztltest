import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2929Test.scala.
ignoreBrowsers("ios,android");
test("B70-ZK-2929", async ({ page }) => {
	// since mobile will always have a scrollbar, and default to be invisible, so we ignore them
	await runZTL();
	const buttons = page.locator("zk=.z-combobox-button");
	const popup = page.locator("zk=.z-combobox-popup").first(); // the first Combobox's popup
	await buttons.nth(0).click();
	await waitResponse(); // the check below must see the loaded items once the popup has finished sliding down
	await expect(hasHScrollbar(popup)).toBe(false);

	await buttons.nth(1).click();
	await expect(hasHScrollbar(popup)).toBe(false);
});
