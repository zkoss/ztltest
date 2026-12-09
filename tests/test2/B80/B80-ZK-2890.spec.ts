import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_2890Test.scala.
test("B80-ZK-2890", async ({ page }) => {
	await runZTL();
	const treerow = page.locator("zk=.z-treerow").nth(0); // row "1"
	await dragAndDrop(treerow, { x: 100, y: 10 });
	const log = getZKLog();
	await expect(log).toContain(">>>3");
	await expect(log).toContain("true");
});
