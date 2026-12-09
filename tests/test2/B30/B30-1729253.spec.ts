import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1729253Test.scala.
test("B30-1729253", async ({ page }) => {
	await runZTL();
	await expect(page.locator('zk=@window[title="My First window"]')).toHaveCount(1);
});
