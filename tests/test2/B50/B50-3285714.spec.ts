import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3285714Test.scala.
test("B50-3285714", async ({ page }) => {
	await runZTL();
	const grid = page.locator("zk=@grid");
	await verScroll(grid, 100);
	await expect(page.locator("zk=@row:contains(Row 9999)")).toBeVisible(); // the rows at the end have arrived
	await verScroll(grid, 50);
	const row5k = page.locator("zk=@row:contains(Row 5000)");
	await expect(measure(row5k, "offsetTop")).toBeGreaterThan(0);
	await expect
		.poll(async () => (await measure(row5k, "offsetTop")) < (await measure(grid, "innerHeight")))
		.toBe(true);
});
