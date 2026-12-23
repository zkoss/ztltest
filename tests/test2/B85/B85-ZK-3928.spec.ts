import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3928Test.scala.
test("B85-ZK-3928", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button:contains(Open item-0)").click();
	await expect(page.locator("zk=.z-treerow:contains(item-0-0-1)")).toBeVisible(); // "item-0" has opened

	await page.locator("zk=@button:contains(Select item-0-0-1)").click();
	await waitResponse(); // the check below must see the reply

	const body = page.locator("zk=@tree .z-tree-body"); // the tree's scrolling area
	await expect(measure(body, "scrollTop"), "The scroll position changes unnecessarily").toBe(0);
});
