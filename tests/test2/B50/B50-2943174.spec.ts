import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2943174Test.scala.
test("B50-2943174", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button").click();
	await expect(getZKLog()).toContain("true");
});
