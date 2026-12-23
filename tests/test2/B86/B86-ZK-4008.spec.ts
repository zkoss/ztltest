import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_4008Test.scala.
test("B86-ZK-4008", async ({ page }) => {
	await runZTL();
	const cell = page.locator("zk=@row td:last .z-row-content"); // the last row's last cell
	await page.locator("zk=@button:contains(append)").click();
	await waitResponse(); // the width below must be read after the reply's new column has been sized

	const widthCell = await measure(cell, "width");

	await page.locator("zk=@button:contains(invalidate)").click();
	await waitResponse(); // the check below must see the reply

	const widthCellInvalidated = await measure(cell, "width");
	await expectEqualWithin(widthCell, widthCellInvalidated, 2);
});
