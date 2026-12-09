import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1876252Test.scala.
test("B30-1876252", async ({ page }) => {
	await runZTL();
	const listbox1 = page.locator("zk=.z-listbox:eq(0)"); // the first listbox, of rows=1
	const listbox2 = page.locator("zk=.z-listbox:eq(1)"); // the second listbox, of rows=2
	const rowHeight = await measure(page.locator("zk=.z-listitem").first(), "height"); // "Rows=1"
	// make sure the row height in second listbox is same as first.
	await expect(measure(page.locator("zk=.z-listitem:eq(1)"), "height")).toBe(rowHeight); // "Rows=2"
	// breeze ie8's height will bigger then listrow for 2px .
	// I am not sure it's a spec or not.
	await expectEqualWithin(rowHeight, measure(listbox1, "height"), 2);
	// something the rowHeight will be odd, so have a tolerant 1.
	await expectEqualWithin(rowHeight * 2, measure(listbox2, "height"), 2);
});
