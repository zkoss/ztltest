import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1845026Test.scala.
test("B30-1845026", async ({ page }) => {
	await runZTL();
	const txtbox = page.locator("zk=$txtbox");
	const firstRow = page.locator("zk=@treerow:eq(0)");
	await firstRow.click({ position: { x: 1, y: 1 } }); // get selected
	await firstRow.click({ position: { x: 1, y: 1 } }); // get selected
	await txtbox.focus();
	await txtbox.pressSequentially("a");
	await blurField(txtbox);
	await page.locator("zk=@treerow:eq(1)").click({ position: { x: 1, y: 1 } });
	// when textbox onChange , the first row will be changed
	await waitResponse(); // the check below must see the reply
	await expect(firstRow).toContainText("a");
});
