import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2784Test.scala.
ignoreBrowsers("ios,android");
test("B70-ZK-2784", async ({ page }) => {
	await runZTL();
	await windowResizeTo(1024, 768);
	await page.locator("zk=$click1").click();
	await expect(page.locator("zk=$inc1")).toBeVisible(); // the click's change has arrived
	await page.locator("zk=$click2").click();
	await expect(page.locator("zk=$inc2")).toBeVisible(); // the click's change has arrived
	await windowResizeTo(1024, 760);
	await expect(page.locator("zk=.z-scrollbar-vertical-embed")).toHaveCount(1);
});
