import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2710830Test.scala.
test("B36-2710830", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button").click();
	await expect(getZKLog()).toBe("true");
});
