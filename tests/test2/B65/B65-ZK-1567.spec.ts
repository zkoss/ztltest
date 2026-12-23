import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1567Test.scala.
test("B65-ZK-1567", async ({ page }) => {
	await runZTL();
	// zclass="none" drops the theme's menubar styles, so the alignment is IceBlue's layout only.
	test.skip((await themeName()) !== "iceblue", "ignored on themes other than IceBlue");
	await page.locator("zk=.z-menu:contains(More)").click();
	// The menupopup should align with the left of 'More' menu
	await expectEqualWithin(
		measure(page.locator("zk=.z-menu"), "offsetLeft"),
		measure(page.locator("zk=.z-menupopup"), "offsetLeft"),
		3,
	);
});
