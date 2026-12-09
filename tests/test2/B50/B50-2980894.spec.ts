import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2980894Test.scala.
test("B50-2980894", async ({ page }) => {
	await runZTL(`<datebox id="db" readonly="true" />`);
	const db = page.locator("zk=$db");
	await db.locator("zkn=btn").click(); // its drop-down button
	const cal = db.locator("zkn=pp").locator(":scope > *").first(); // the calendar in its popup
	await cal.locator("zkn=ty").click(); // its title's year
	const mid = cal.locator("zkn=mid"); // its body
	await expect(mid).toContainClass("z-calendar-year");
	await cal.locator("zkn=y0").click(); // the first year
	await expect(mid).toHaveClass(/z-calendar-mon/);
	await cal.locator("zkn=m0").click(); // the first month
	await expect(mid).toContainClass("z-calendar-body");
});
