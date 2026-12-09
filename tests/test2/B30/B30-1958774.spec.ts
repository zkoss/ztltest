import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1958774Test.scala.
test("B30-1958774", async ({ page }) => {
	await runZTL();
	await expect(page.locator('zk=@window[title="tree demo"]')).toHaveCount(1);
	await expect(page.locator('zk=@window:not(@window[title="tree demo"])')).toHaveCount(0);
});
