import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3833Test.scala.
test("B85-ZK-3833", async ({ page }) => {
	await runZTL();
	const selected = page.locator("zk=.z-calendar-selected:eq(0)");
	await page.locator("zk=.z-datebox-button:eq(0)").click(); // the Lisbon Datebox's button
	// the Lisbon Datebox's popup has opened
	await expect(page.locator("zk=.z-datebox:eq(0)").locator("zkn=pp")).toBeVisible();
	await expect(selected).toHaveText("1");
	await page.locator("body").click();
	// the Lisbon Datebox's popup has closed
	await expect(page.locator("zk=.z-datebox:eq(0)").locator("zkn=pp")).toBeHidden();
	await page.locator("zk=.z-datebox-button:eq(1)").click(); // the Berlin Datebox's button
	// the Berlin Datebox's popup has opened
	await expect(page.locator("zk=.z-datebox:eq(1)").locator("zkn=pp")).toBeVisible();
	await expect(selected).toHaveText("1");
});
