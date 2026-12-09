import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2468Test.scala.
test("B70-ZK-2468", async ({ page }) => {
	await runZTL();
	const columns = page.locator("zk=.z-column");
	const cells = page.locator("zk=.z-row:eq(0) > .z-cell");
	for (let i = 0; i <= 2; i++) {
		await expectEqualWithin(measure(columns.nth(i), "offsetLeft"), measure(cells.nth(i), "offsetLeft"), 1);
	}
});
