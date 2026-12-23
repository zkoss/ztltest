import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3800Test.scala.
ignoreBrowsers("safari,ios", "Playwright's WebKit lays the image buttons out 0.31 px taller than Safari does");
test("B85-ZK-3800", async ({ page }) => {
	await runZTL();
	await page.locator("zk=$btnCheck").click();
	await expect(prop(page.locator("zk=$result"), "innerHTML"), "The height of buttons are not the same.").toBe("true");
});
