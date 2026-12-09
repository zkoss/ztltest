import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2514Test.scala.
test("B70-ZK-2514", async ({ page }) => {
	await runZTL();
	const vsplitter = page.locator("zk=.z-splitter-horizontal"); // between Column 1 and Column 2
	const vbox = page.locator("zk=.z-vbox");
	await dragdropTo(vsplitter, { x: 3, y: 3 }, { x: -200, y: 3 });
	await waitResponse(); // the measure below must see the drag's reply
	const oldWidth = await measure(vbox, "width");
	await dragdropTo(vsplitter, { x: 3, y: 3 }, { x: 230, y: 3 });
	await expect(measure(vbox, "width")).toBeGreaterThan(oldWidth);
	await waitResponse(); // the measure below must see the drag's reply
	const hsplitter = page.locator("zk=.z-splitter-vertical"); // between Column 1-1 and Column 1-2
	const oldHeight = await measure(vbox, "height");
	await dragdropTo(hsplitter, { x: 3, y: 3 }, { x: 3, y: -100 });
	await expect(measure(vbox, "height")).toBe(oldHeight);
});
