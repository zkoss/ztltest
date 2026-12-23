import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2124391Test.scala.
test("B30-2124391", async ({ page }) => {
	await runZTL();
	await expect(page.locator("zk=@treeitem:eq(0)")).toContainText("Group0");
	await expect(page.locator("zk=@treeitem:eq(1)")).toContainText("Group1");
	await expect(page.locator("zk=@treeitem:eq(2)")).toContainText("Group2");
	await expect(page.locator("zk=@treeitem:eq(3)")).toContainText("Group3");
	await expect(page.locator("zk=@treeitem:eq(4)")).toContainText("Group4");
});
