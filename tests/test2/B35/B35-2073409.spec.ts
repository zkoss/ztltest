import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2073409Test.scala.
test("B35-2073409", async ({ page }) => {
	await runZTL();

	// 1. Add group button
	await page.locator("zk=$addgroup").click();

	const gr1 = page.locator("zk=$group1");

	// Group1 exists
	await expect(gr1).toContainText("Group1");

	// Click group to open
	await gr1.locator("zk=span").first().click(); // its open icon

	// Verify if new rows exists in group
	const row0 = page.locator("zk=$row1");
	const row1 = page.locator("zk=$row2");

	await expect(row0).toHaveCount(1);
	await expect(row1).toHaveCount(1);

	// Verify if group open works well (rows are visible)
	await expect(row0).toBeVisible();
	await expect(row1).toBeVisible();

	// 2. Add foot button
	await page.locator("zk=$addfoot").click();

	// Foot1 exists
	await expect(page.locator("zk=$foot1")).toHaveText("footer");
});
