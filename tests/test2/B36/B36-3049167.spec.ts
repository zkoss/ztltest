import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_3049167Test.scala.
test("B36-3049167", async ({ page }) => {
	await runZTL();
	// Listbox
	// Get element ZK Forge
	// Get element ZK GWT
	const item0 = page.locator("zk=.z-listbox-body .z-listcell:eq(0)");
	const item2 = page.locator("zk=.z-listbox-body .z-listcell:eq(2)");
	const pos = { x: await measure(item2, "positionLeft"), y: await measure(item2, "positionTop") };
	await dragAndDrop(item0, pos);
	await expect(item0).toHaveText("ZK Mobile"); // the drop's change has arrived
	// Verify qty
	await expect(page.locator("zk=.z-listbox .z-paging-info > span:eq(0)")).toHaveText("[ 1 - 5 / 8 ]");
	// Grid
	// Get element ZK Forge
	const item01 = page.locator("zk=.z-grid .z-label:eq(0)");
	await dragAndDrop(item01, pos);
	await expect(item01).toHaveText("ZK Mobile"); // the drop's change has arrived
	// Verify qty
	await expect(page.locator("zk=.z-grid .z-paging-info > span:eq(0)")).toHaveText("[ 1 - 5 / 8 ]");
});
