import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2874039Test.scala.
test("B36-2874039", async ({ page }) => {
	await runZTL();

	// Click change button
	await page.locator("zk=$change").click();

	// Check change No Bug to Bug
	await expect(page.locator("zk=.z-center-header")).toHaveText("Bug");

	// Verify Scrollbar
	const lb = page.locator("zk=$listbox");
	await expect(hasHScrollbar(lb)).toBe(false);

	await expect(hasHScrollbar(lb.locator("zkn=body"))).toBe(false); // its scrolling area
});
