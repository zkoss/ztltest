import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_890Test.scala.
// Not ignored on Chrome, Firefox or Safari: the ignore left only IE.
test("B50-ZK-890", async ({ page }) => {
	await runZTL();
	const columns = page.locator("zk=.z-column");
	await expect(columns.nth(0)).toBeVisible();
	await expect(columns.nth(1)).toBeVisible();
	await expect(columns.nth(2)).toBeVisible();
});
