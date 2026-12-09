import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1213Test.scala.
test("B65-ZK-1213", async ({ page }) => {
	await runZTL();
	const cal = page.locator("zk=.z-calendar");
	const title = page.locator("zk=.z-calendar-title");
	const selected = page.locator("zk=.z-calendar-weekday.z-calendar-selected");

	// Note: dont simplify it cuz opera will throw exception
	async function selectAndClickRight(
		year: string,
		month: string,
		day: string,
		yearMonth: string,
		dayOfNextMonth: string,
	) {
		await cal.locator("zkn=ty").click(); // the year in its title
		await cal.locator("zkn=tyd").click(); // the decade in its title
		await page.locator('zk=.z-calendar-cell[data-value="2010"]').click(); // the 2010s
		await page.locator(`zk=.z-calendar-cell:contains(${year})`).click();
		await page.locator(`zk=.z-calendar-cell:contains(${month})`).click();
		await page.locator(`zk=.z-calendar-cell:contains(${day})`).click();
		await cal.locator("zkn=right").click(); // its next arrow
		await expect(title).toHaveText(yearMonth);
		await expect(selected).toHaveText(dayOfNextMonth);
	}

	// 1. Select Dec 16 2012 and click right arrow, should see Jan 16 2013
	await selectAndClickRight("2012", "Dec", "16", "Jan 2013", "16");

	// 2. Select Jan 31 2012 and click right arrow, should see Feb 29 2012
	await selectAndClickRight("2012", "Jan", "31", "Feb 2012", "29");
});
