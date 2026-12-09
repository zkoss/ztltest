import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_521Test.scala.
ignoreBrowsers("chrome,safari");
test("B50-ZK-521", async ({ page }) => {
	await runZTL();
	await expectEqual(
		measure(page.locator("zk=.z-select"), "outerWidth"),
		measure(page.locator("zk=.z-button"), "outerWidth"),
	);
});
