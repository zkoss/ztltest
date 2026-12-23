import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_725Test.scala.
test("B60-ZK-725", async ({ page }) => {
	await runZTL();
	const rows = page.locator("zk=@row"); // the rows in ZK's widget order
	const zRows = page.locator("zk=.z-row"); // the rows in page order
	await page.locator("zk=@column:eq(0)").click({ position: { x: 2, y: 2 } });
	await expect(zRows).toHaveText(["A", "B", "C"]); // the click's change has arrived
	for (let i = 0; i < 3; i++) {
		await expectEqual(prop(rows.nth(i), "id"), prop(zRows.nth(i), "id"), "should sorted correctly");
	}
});
