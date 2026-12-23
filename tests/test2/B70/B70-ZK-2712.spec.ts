import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2712Test.scala.
test("B70-ZK-2712", async ({ page }) => {
	await runZTL();
	const tree = page.locator("zk=@tree");
	await verScroll(tree, 100);
	await waitResponse(); // the click below must come after its reply, which renders the rows the scroll shows
	await page.locator("zk=@treerow").last().click();
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=@treerow")).toHaveCount(1);
	await expect(page.locator("zk=.z-treecell-content")).toContainText("New item");
});
