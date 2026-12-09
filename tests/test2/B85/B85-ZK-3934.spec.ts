import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3934Test.scala.
test("B85-ZK-3934", async ({ page }) => {
	await runZTL();
	const log = getZKLog();
	await page.locator("zk=@button:eq(0)").click(); // "Listbox"
	await expect(log).toContain(".z-listcell : 150 / 150");
	await closeZKLog();

	await page.locator("zk=@button:eq(1)").click(); // "Grid"
	await expect(log).toContain(".z-cell : 150 / 150");
	await closeZKLog();

	await page.locator("zk=@button:eq(2)").click(); // "Tree"
	await expect(log).toContain(".z-treecell : 150 / 150");
});
