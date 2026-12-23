import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3007Test.scala.
test("B80-ZK-3007", async ({ page }) => {
	await runZTL();
	const grid = page.locator("zk=@grid").nth(0); // the grid under "Test case for ZK-3007"
	await expect(grid).toBeAttached();
	for (let i = 0; i <= 3; i++) {
		const c1 = page.locator("zk=@column").nth(i); // that grid's column i
		const rc1 = page.locator("zk=@row").nth(0).locator(":scope > *").nth(i); // its cell in the first row
		await expectEqualWithin(measure(c1, "outerWidth"), measure(rc1, "outerWidth"), 1);
	}
});
