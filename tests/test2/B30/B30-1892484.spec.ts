import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1892484Test.scala.
test("B30-1892484", async ({ page }) => {
	await runZTL();
	// Click 'serialize tree'
	await page.locator("zk=@button:eq(2)").click();

	// Check 2 trees
	await expect(page.locator("zk=.z-tree:eq(0)")).toBeVisible();
	await expect(page.locator("zk=.z-tree:eq(1)")).toBeVisible();

	// Click 'replace'
	await page.locator("zk=@button:eq(0)").click();

	const j1 = page.locator("zk=.z-tree:eq(0) .z-treecell:eq(2)");
	const j2 = page.locator("zk=.z-tree:eq(1) .z-treecell:eq(2)");

	const l2 = "Matter";
	const l1 = "[Clinton, Obama]";

	// Tree 1 is modified
	await expect(j1).toContainText(l1);

	// Tree 2 not modified
	await expect(j2).toContainText(l2);

	// Click 'replace 2'
	await page.locator("zk=@button:eq(1)").click();

	const j21 = page.locator("zk=.z-tree:eq(0) .z-treecell:eq(2)");
	const j22 = page.locator("zk=.z-tree:eq(1) .z-treecell:eq(2)");
	await expect(j22).toContainText(l1); // the click's change has arrived

	// Tree 1 is not modified
	await expect(j21).toContainText(l1);

	// Tree 2 is modified
	await expect(j22).toContainText(l1);
});
