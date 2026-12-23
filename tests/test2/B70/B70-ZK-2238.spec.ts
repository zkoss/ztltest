import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2238Test.scala.
test("B70-ZK-2238", async ({ page }) => {
	await runZTL();
	const tree = page.locator("zk=.z-tree");
	await expect(tree.locator("zkn=bpad")).toBeVisible(); // render on demand has finished setting up its padding
	await verScroll(tree, 100);
	await page.locator("zk=.z-treerow:contains(99)").first().locator("zkn=open").click(); // "tree cell 99"'s open icon
	await expect(tree, "the tree should not out of view").toBeVisible();
});
