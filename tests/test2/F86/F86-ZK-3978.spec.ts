import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F86/F86_ZK_3978Test.scala.
test("F86-ZK-3978", async ({ page }) => {
	await runZTL();
	const tree = page.locator("zk=@tree");
	const log = getZKLog();
	const logLines = async () => (await log).split("\n").filter(Boolean).length; // "" has no lines
	await verScroll(tree, 50);
	await expect.poll(logLines).toBe(1); // the scroll's row loading has arrived in the log
	await verScroll(tree, 0);
	await expect.poll(logLines).toBe(2); // the scroll's row loading has arrived in the log
	await closeZKLog();
	await page.locator("zk=.z-tree-icon:eq(0)").click(); // item-1's open icon
	await expect.poll(logLines, { message: "OnDataLoading more than once" }).toBe(1);
});
