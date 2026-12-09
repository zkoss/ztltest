import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1609Test.scala.
test("B65-ZK-1609", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-button:contains(close)").click();
	await expect(page.locator("zk=.z-treerow:contains(Node 2)")).toBeHidden(); // the click's change has arrived
	await page.locator("zk=.z-treerow").first().locator("zkn=icon").click(); // Node 1's open icon
	await waitResponse(); // the check below must see the reply
	await expect(
		page.locator("zk=.z-treerow:contains(Node 2)").locator("zkn=icon"), // its open icon
		"should see the Node2 is closed, and with a close icon",
	).toContainClass("z-tree-close");
});
