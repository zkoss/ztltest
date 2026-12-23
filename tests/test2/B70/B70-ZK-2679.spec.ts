import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2679Test.scala.
test("B70-ZK-2679", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-datebox").locator("zkn=btn").click(); // its drop-down button
	await page.locator("zk=.z-calendar-right").click(); // the popup calendar's next arrow
	await waitResponse(); // the check below must see the click's effect
	await expect(getZKLog()).toBe("");
});
