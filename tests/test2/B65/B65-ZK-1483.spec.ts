import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1483Test.scala.
test("B65-ZK-1483", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-button:contains(Select All)").click();
	await waitResponse(); // the scrolls below must come after its reply, which selects all 1000 items
	const listboxBody = page.locator("zk=.z-listbox-body");
	await listboxBody.hover();
	await page.mouse.wheel(0, 360);
	await page.mouse.wheel(0, 360);

	await page.waitForTimeout(500); // the position must hold after the Listbox reports it, 300 ms after the scroll
	await expect(
		measure(listboxBody, "scrollTop"),
		"The scrollbar position should not vibrate when released.",
	).toBe(720);
});
