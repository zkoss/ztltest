import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1222Test.scala.
ignoreBrowsers("ios,android");
test("B60-ZK-1222", async ({ page }) => {
	await runZTL();
	const popup = page.locator("zk=.z-popup");
	const mask = page.locator("zk=.z-apply-mask"); // the tooltip's loading mask

	await page.locator("zk=.z-listitem:contains(Mouse hover - tooltip)").hover();
	await expect(popup, "should see a tooltip loading for about 2 seconds.").toHaveCount(1);
	await expect(mask, "should see a tooltip loading for about 2 seconds.").toHaveCount(1);
	await expect(
		popup,
		"If you see the tooltip appearing and disappearing several times while it is loading, it is an error.",
	).toHaveCount(1);
	await expect(mask).toHaveCount(0);
	await page.locator("zk=.z-listcell:contains(Click - popup)").click({ position: { x: 2, y: 2 } });
	await waitResponse(); // the check below must see the reply
	await expect(
		popup,
		"Then, the tooltip should keep displaying until the mouse cursor is click outside the second data row.",
	).toBeVisible();
	await page.locator("zk=.z-listhead").click({ position: { x: 3, y: 3 } });
	await expect(
		popup,
		"Then, the tooltip should keep displaying until the mouse cursor is click outside the second data row.",
	).toBeHidden();
});
