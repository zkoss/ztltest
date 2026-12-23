import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_3985Test.scala.
test("B86-ZK-3985", async ({ page }) => {
	await runZTL();
	const log = getZKLog();
	const listboxHeight = await measure(page.locator("zk=.z-listbox"), "height");
	await page.locator("zk=.z-listcell").nth(0).click();
	await expect(log).toContain(String(listboxHeight));
	await closeZKLog();

	const gridHeight = await measure(page.locator("zk=.z-grid"), "height");
	await page.locator("zk=.z-cell").nth(0).click();
	await expect(log).toContain(String(gridHeight));
	await closeZKLog();

	const treeHeight = await measure(page.locator("zk=.z-tree"), "height");
	await page.locator("zk=.z-treecell").nth(0).click();
	await expect(log).toContain(String(treeHeight));
	await closeZKLog();
});
