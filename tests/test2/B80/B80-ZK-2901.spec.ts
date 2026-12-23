import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_2901Test.scala.
test("B80-ZK-2901", async ({ page }) => {
	await runZTL();
	const button = page.locator("zk=button");
	// click button to start removing tree items
	await button.click();
	// wait for at most 3 seconds, if longer, it is a bug (only IE)
	// check the content of the first item is "1490"
	await expect(page.locator("zk=.z-treecell-content .z-label").first(), "expecting 1490").toHaveText("1490");
});
