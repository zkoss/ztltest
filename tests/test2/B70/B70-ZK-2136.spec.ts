import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2136Test.scala.
test("B70-ZK-2136", async ({ page }) => {
	await runZTL();
	const log = getZKLog();
	await dragAndDrop(page.locator("zk=$item1"), { x: 2, y: 100 });
	await expect(log, "the detail text of the paging bar should be updated").toContain("true");
});
