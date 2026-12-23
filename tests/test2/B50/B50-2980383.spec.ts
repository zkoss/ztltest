import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2980383Test.scala.
test("B50-2980383", async ({ page }) => {
	await runZTL();
	const header = page.locator("zk=$tabs"); // the tab strip
	const tab = page.locator("zk=$last");
	const tabRight = (await prop(tab, "offsetLeft")) + (await prop(tab, "offsetWidth"));
	// the strip slides there in steps after the page or a font loads
	// one px tolerant would be ok .
	await expectEqualWithin(prop(header, "scrollLeft"), tabRight - (await prop(header, "offsetWidth")), 1);
});
