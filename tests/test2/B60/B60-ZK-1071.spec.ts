import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1071Test.scala.
test("B60-ZK-1071", async ({ page }) => {
	await runZTL();
	const bb = page.locator("zk=.z-bandbox");
	await bb.click();
	await page.locator("zk=.z-listcell:contains(B)").click();
	await expect(bb.locator("zkn=real"), "the bandbox value should become 'B'").toHaveValue("B"); // its input
	await page.locator("zk=.z-button:eq(0)").click();
	await expect(
		page.locator("zk=.z-messagebox-window .z-label"),
		"it should pop up a 'value:B' messagebox",
	).toContainText("value:B");
});
