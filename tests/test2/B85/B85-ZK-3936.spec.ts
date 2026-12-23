import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3936Test.scala.
test("B85-ZK-3936", async ({ page }) => {
	await runZTL();
	const combo1 = page.locator("zk=$combo1");
	const widthBeforeCloseTree = await measure(combo1, "width");
	await page.locator("zk=.z-icon-caret-down").first().click(); // the tree item's open icon
	await expect(page.locator("zk=@treerow:contains(Text after combobox)")).toBeHidden(); // the tree item has closed
	await expect(measure(combo1, "width")).toBe(widthBeforeCloseTree);
});
