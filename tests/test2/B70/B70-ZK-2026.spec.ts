import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2026Test.scala.
test("B70-ZK-2026", async ({ page }) => {
	await runZTL();
	const datebox = page.locator("zk=.z-datebox");
	await datebox.locator("zkn=btn").click(); // its drop-down button
	const calendar0 = page.locator("zk=.z-calendar:eq(0)");
	const title = calendar0.locator("zk=.z-calendar-title .z-calendar-text");
	await title.nth(1).click(); // the year
	await title.nth(0).click(); // the year range
	await calendar0.locator('zk=.z-calendar-body td[data-value="2010"]').click();
	await calendar0.locator("zk=.z-calendar-body td:contains(2013)").click();
	await calendar0.locator("zk=.z-calendar-body td").nth(9).click(); // October
	await calendar0.locator("zk=.z-calendar-body td:contains(20)").click();
	await expect(datebox.locator("zkn=pp")).toBeHidden(); // its popup has closed
	const cal = new Date();
	const real = datebox.locator("zkn=real"); // its input
	await expect(prop(real, "value"), "the year should not changes to the current year.").not.toContain(
		String(cal.getFullYear()),
	);
});
