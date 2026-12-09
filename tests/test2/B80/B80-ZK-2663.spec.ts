import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_2663Test.scala.
test("B80-ZK-2663", async ({ page }) => {
	await page.goto("test2/B80-ZK-2663.zhtml");
	await page.locator("zk=.z-button").click();
	await expect(page.locator("zk=.z-popup")).toHaveCSS("display", "block");
});
