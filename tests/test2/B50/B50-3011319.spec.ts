import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3011319Test.scala.
test("B50-3011319", async ({ page }) => {
	await runZTL();
	const db = page.locator("zk=$db");
	const btn = page.locator("zk=$btn");
	const dbBtn = db.locator("zkn=btn"); // its drop-down button
	const pp = db.locator("zkn=pp"); // its popup
	const title = pp.locator("zk=.z-calendar-title").locator("zk=.z-calendar-text").first(); // the shown month
	const selected = pp.locator("zk=.z-calendar-selected").first();
	await dbBtn.click();
	await pp.locator("zk=.z-calendar-left").first().click(); // the previous-month arrow

	// wait animation
	await expect(prop(title, "innerHTML"), "the title should be April").toContain("Apr");
	await expect(prop(selected, "innerHTML"), "the 30th day of April should be selected").toContain("30");

	await btn.click();
	await waitResponse(); // the popup opened next must not get the reply, which resets its calendar

	await dbBtn.click();
	await page.locator("zk=.z-calendar-text").first().click(); // the shown month, in the calendar's title

	// wait animation
	await page.locator("zk=.z-calendar-month").locator("zk=td").nth(1).click(); // February

	// wait animation
	await expect(prop(title, "innerHTML"), "the title should be Feburary").toContain("Feb");
	await expect(prop(selected, "innerHTML"), "the 28th day of Feburary should be selected").toContain("28");
});
