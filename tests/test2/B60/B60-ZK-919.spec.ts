import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_919Test.scala.
test("B60-ZK-919", async ({ page }) => {
	await runZTL();
	for (let i = 0; i <= 3; i++) {
		await page.locator(`zk=.z-datebox:eq(${i})`).locator("zkn=btn").click(); // its drop-down button
		// day 14 in its popup
		await page.locator(`zk=.z-calendar:eq(${i}) .z-calendar-cell:contains(14)`).first().click();
	}
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-errorbox"), "should not see any error message.").toHaveCount(0);
});
