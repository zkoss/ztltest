import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F65/F65_ZK_1825Test.scala.
test("F65-ZK-1825", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-datebox").locator("zkn=btn").click(); // its drop-down button

	const calendar0 = page.locator("zk=.z-calendar:eq(0)"); // the calendar in the Datebox's popup
	await calendar0.locator("zk=.z-calendar-title .z-calendar-text").nth(1).click(); // the year in its title
	await calendar0.locator("zk=.z-calendar-title .z-calendar-text").nth(0).click(); // the years in its title
	await calendar0.locator('zk=.z-calendar-body td[data-value="2010"]').click();
	await calendar0.locator("zk=.z-calendar-body td:contains(2013)").click();
	await calendar0.locator("zk=.z-calendar-body td").nth(9).click(); // October
	await calendar0.locator("zk=.z-calendar-body td:contains(20)").click();
	await page.locator("zk=.z-button").click();

	await expect(
		page.locator("zk=.z-messagebox-window .z-label:contains(Sun Oct 20)"),
		"It shouldn't be reset to today",
	).toHaveCount(1);
});
