import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_700Test.scala.
ignoreBrowsers("chrome,ff,safari");
test("B50-ZK-700", async ({ page }) => {
	await runZTL();
	await page.locator("zk=$div").click();
	await page.locator("zk=.z-button").nth(0).click(); // "test area two"
	const log = getZKLog();
	await expect(log).toBe("100 + 100 + 100 = 300\n100 + 100 + 100 = 300");
});
