import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3600Test.scala.
test("B85-ZK-3600", async ({ page }) => {
	await runZTL();
	const gridBody = page.locator("zk=@grid:eq(0) .z-grid-body"); // the first grid's scrolling area
	const listboxBody = page.locator("zk=@listbox:eq(0) .z-listbox-body"); // the first listbox's scrolling area
	const gridHeight = await measure(gridBody, "scrollHeight");
	const listboxHeight = await measure(listboxBody, "scrollHeight");

	await page.locator("zk=@button").click();
	await expect(page.locator("zk=$hdrA")).toBeVisible(); // the click's change has arrived

	// ROD dummy height might be inaccurate, so a bigger tolerance is given.
	await expectEqualWithin(gridHeight, measure(gridBody, "scrollHeight"), 100);
	await expectEqualWithin(listboxHeight, measure(listboxBody, "scrollHeight"), 100);
});
