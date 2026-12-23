import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3156Test.scala.
ignoreBrowsers("chrome,ff,safari");
ignoreBrowsers("ios,android", "the page shows Edge's version, which only Edge has");
test("B80-ZK-3156", async ({ page }) => {
	await runZTL();
	await expect(page.locator("zk=.z-label:eq(1)")).toHaveText(/^edge: ./);
});
