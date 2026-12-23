import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3850Test.scala.
test("B85-ZK-3850", async ({ page }) => {
	await runZTL();
	const tr3 = page.locator("zk=@row").nth(2);
	const height = await measure(tr3, "height");

	await page.locator("zk=@button").click();
	await expect(page.locator("zk=$c3")).toBeHidden(); // the click's change has arrived

	await expect(measure(tr3, "height")).toBe(height);
});
