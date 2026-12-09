import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1535Test.scala.
test("B65-ZK-1535", async ({ page }) => {
	await runZTL();
	const button = page.locator("zk=.z-datebox-button");
	// the Calendar's title, its last part (the year, or the years shown)
	const lastText = page.locator("zk=.z-calendar-text").last();

	// check datebox popup
	// 1. type the date
	const input = page.locator("zk=.z-datebox-input");
	await input.fill("Mar 1, 2013");
	await blurField(input);
	// 2. open popup
	await button.click();
	// 3. make sure it is showing Mar, 2013
	await expect(page.locator("zk=.z-datebox-popup .z-calendar-text:eq(0)"), "should see Mar").toHaveText("Mar");
	await expect(page.locator("zk=.z-datebox-popup .z-calendar-text:eq(1)"), "should see 2013").toHaveText("2013");
	// 4. make sure we're seeing 6 weeks shown
	await expect(
		page.locator("zk=.z-datebox-popup").locator("zk=.z-calendar tbody tr"),
		"should see 6 weeks showed.",
	).toHaveCount(6);
	// 5. close the popup first
	await button.click();

	// check calendar
	// 6. click year three times
	await lastText.click();
	await lastText.click();
	await lastText.click();
	// 7. make sure we're seeing "1990-2099"
	await expect(lastText, "should see 1990 - 2099").toHaveText("1990 - 2099");
	// 8. go to 2013
	await page.locator("zk=.z-calendar-cell[data-value=2010]").click();
	await page.locator("zk=.z-calendar-cell[data-value=2013]").click();
	await page.locator("zk=.z-calendar-cell[data-value=2]").click();
	// 9. make sure we're seeing Mar, 2013
	await expect(lastText, "should see 2013").toHaveText("2013");
	await expect(lastText.locator("xpath=preceding-sibling::*[1]"), "should see Mar").toHaveText("Mar");
	// 10. make sure we're seeing 6 weeks shown
	await expect(
		page.locator("zk=.z-calendar").last().locator("zk=tbody tr"),
		"should see 6 weeks showed.",
	).toHaveCount(6, { timeout: 10_000 + 2_000 });
});
