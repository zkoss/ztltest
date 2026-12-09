import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F65/F65_ZK_1277Test.scala.
test("F65-ZK-1277", async ({ page }) => {
	await runZTL();
	// IceBlue gives rows, groups and group footers equal heights; Marble pads group rows less.
	test.skip((await themeName()) !== "iceblue", "ignored on themes other than IceBlue");
	const row = page.locator("zk=.z-row").first(); // "Dell E4500 2.2GHz"
	const group = page.locator("zk=.z-group").first(); // "Dell"
	const groupfoot = page.locator("zk=.z-groupfoot");
	const sameHeights = async () => {
		// due to new theme border
		await expectEqualWithin(measure(row, "outerHeight"), measure(group, "outerHeight"), 3);
		await expectEqualWithin(measure(groupfoot, "outerHeight"), measure(group, "outerHeight"), 3);
	};

	await sameHeights();
	await page.locator("zk=.z-button:contains(Autopaging)").click();
	await waitResponse(); // the checks below must see the reply
	await sameHeights();
});
