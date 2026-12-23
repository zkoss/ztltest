import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2626Test.scala.
test("B70-ZK-2626", async ({ page }) => {
	await runZTL();
	const tree1 = page.locator("zk=.z-tree-body .z-treecell-content").nth(0); // "Item 1" in the first tree
	// "Item 1" in the autopaging tree
	const tree2 = page.locator("zk=.z-tree-body.z-tree-autopaging .z-treecell-content").nth(0);
	await expectEqualWithin(measure(tree1, "outerHeight"), measure(tree2, "outerHeight"), 4);
});
