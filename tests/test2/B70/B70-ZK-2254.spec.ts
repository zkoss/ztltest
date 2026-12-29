import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2254Test.scala.
test("B70-ZK-2254", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-button").first().click(); // "open all"
	await expect(page.locator("zk=.z-label:contains(cc0)")).toBeVisible(); // the click's change has arrived
	await verScroll(page.locator("zk=.z-tree"), 100);
	// exactly "c59": the page's instructions and the "cc59" row contain it too
	await expect(page.getByText("c59", { exact: true }), "the 'c59' label should be there.").toBeAttached();
});
