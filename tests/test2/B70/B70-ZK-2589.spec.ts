import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2589Test.scala.
test("B70-ZK-2589", async ({ page }) => {
	await runZTL();
	const tree = page.locator("zk=@tree");
	await verScroll(tree, 10);

	const icon = page.locator("zk=.z-treerow .z-tree-icon").nth(7); // "test-8"'s open icon
	await icon.click();
	await expect(page.locator("zk=.z-treerow:contains(test-8-1)").first()).toBeVisible(); // its children have arrived
	await icon.click();
	await waitResponse(); // the scroll below must come after its reply, which renders the rows the close shows
	await verScroll(tree, 100);
	await expect(page.locator("zk=.z-treerow:contains(test-60)")).toBeVisible(); // the scroll's rows have arrived
	const lastRow = page.locator("zk=.z-treerow").last();
	await expect(lastRow).toBeVisible();
	await expect(lastRow.locator("zk=.z-label").first()).toHaveText("test-60");
});
