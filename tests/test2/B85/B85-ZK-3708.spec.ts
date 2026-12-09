import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3708Test.scala.
test("B85-ZK-3708", async ({ page }) => {
	await runZTL();
	const splitlayouts = page.locator("zk=.z-splitlayout");

	const firstSplitlayout = splitlayouts.nth(0);
	const firstSplitter = firstSplitlayout.locator(":scope > *").nth(1); // its splitter
	await expect(measure(firstSplitter, "width")).toBe(await measure(firstSplitlayout, "width"));

	const secondSplitlayout = splitlayouts.nth(1);
	const secondSplitter = secondSplitlayout.locator(":scope > *").nth(1); // its splitter
	await expect(measure(secondSplitter, "height")).toBe(await measure(secondSplitlayout, "height"));
});
