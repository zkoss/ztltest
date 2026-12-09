import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2515562Test.scala.
test("B35-2515562", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-datebox").locator("zkn=btn").click(); // its drop-down button
	// the month in the calendar's title
	await expect(page.locator("zk=.z-calendar-text").first()).toHaveCSS("color", "rgb(255, 255, 0)"); // yellow
});
