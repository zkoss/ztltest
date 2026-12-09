import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3231Test.scala.
test("B80-ZK-3231", async ({ page }) => {
	await runZTL();
	const checkbox = page.locator("zk=.z-listitem-checkbox").first(); // the first row's check mark
	const intbox = page.locator("zk=.z-intbox");
	await checkbox.click();
	await expect(intbox).toHaveValue("1");
	await page.locator("zk=.z-icon-angle-right").first().click(); // the paging's next-page button
	await expect(page.locator("zk=@listitem:contains(you)")).toBeVisible(); // page 2 has arrived
	await checkbox.click();
	await expect(intbox).toHaveValue("2");
});
