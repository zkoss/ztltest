import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3858Test.scala.
test("B85-ZK-3858", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-button").click();
	await expect(page.locator("zk=$container")).toHaveCSS("height", "600px"); // the click's change has arrived
	await expect(measure(page.locator("zk=.z-center-body > div"), "width")).toBe(
		await measure(page.locator("zk=.z-north-body > div"), "width"),
	);
});
