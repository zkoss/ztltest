import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B95/B95_ZK_4665Test.scala.
ignoreBrowsers("chrome,safari,edge");
test("B95-ZK-4665", async ({ page }) => {
	await runZTL();
	await expectEqual(measure(page.locator("zk=$cMid"), "offsetTop"), measure(page.locator("zk=$cRig"), "offsetTop"));
});
