import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3091153Test.scala.
test("B50-3091153", async ({ page }) => {
	await runZTL();
	const rows = page.locator("zk=.z-treerow");
	const selected = page.locator("zk=.z-treerow-selected");
	await expect(rows).toHaveCount(1);
	await expect(selected).toHaveCount(1);
	await rows.locator("zkn=icon").click(); // its open icon
	await expect(selected).toHaveCount(6);
	await expect(rows).toHaveCount(6);
	await page.locator('zk=@button[label="deSelectAll"]').click();
	await expect(selected).toHaveCount(0);
	await expect(rows).toHaveCount(6);
	await page.locator('zk=@button[label="selectAll"]').click();
	await expect(selected).toHaveCount(6);
	await expect(rows).toHaveCount(6);
});
