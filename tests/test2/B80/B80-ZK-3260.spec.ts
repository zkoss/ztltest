import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3260Test.scala.
test("B80-ZK-3260", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-datebox-button").click();
	const cell = page.locator("zk=.z-calendar-cell:eq(0)"); // the first day in the popup's calendar
	await cell.click();
	await expect(page.locator("zk=.z-datebox-input")).not.toHaveValue("");
});
