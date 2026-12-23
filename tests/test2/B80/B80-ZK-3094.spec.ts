import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3094Test.scala.
test("B80-ZK-3094", async ({ page }) => {
	await runZTL();
	const left = page.locator("zk=.z-menubar-left.z-menubar-scrollable");
	const right = page.locator("zk=.z-menubar-right.z-menubar-scrollable");

	await page.locator('zk=.z-button:contains("make smaller")').click();

	await expect(left, "Expecting to see menubar left scrollable button, got none").toHaveCount(1);
	await expect(right, "Expecting to see menubar right scrollable button, got none").toHaveCount(1);

	await page.locator('zk=.z-button:contains("produce bug")').click();

	await expect(left, "Expecting to see menubar left scrollable button, got none").toHaveCount(1);
	await expect(right, "Expecting to see menubar right scrollable button, got none").toHaveCount(1);
});
