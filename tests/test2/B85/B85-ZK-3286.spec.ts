import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3286Test.scala.
test("B85-ZK-3286", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-datebox-button").click();
	const date = page.locator("zk=.z-calendar-cell.z-calendar-weekday:eq(15)"); // a day in the popup's calendar
	await date.hover();
	await date.click();
	await expect(page.locator("zk=.z-datebox-input")).not.toHaveValue("");
});
