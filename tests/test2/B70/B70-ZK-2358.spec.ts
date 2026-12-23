import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2358Test.scala.
test("B70-ZK-2358", async ({ page }) => {
	await runZTL();
	const cell = page.locator("zk=@listitem").first().locator("zk=@listcell").last(); // "555" in the first row
	const header = page.locator("zk=@listheader").last(); // "555", the last header

	// Column borders shouldn't to be mis-aligned to listbox header's border.
	await expectEqualWithin(measure(cell, "offsetLeft"), measure(header, "offsetLeft"), 1);
});
