import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3786Test.scala.
test("B85-ZK-3786", async ({ page }) => {
	await runZTL();
	const tree = page.locator("zk=$tree");
	const body = tree.locator("zkn=body"); // its scrolling area
	const addUnderBottom = page.locator('zk=@button[label="add under bottom"]');
	const addUponTop = page.locator('zk=@button[label="add upon top"]');
	const addedRows = page.locator("zk=.z-treerow:contains(test)");
	const selectedRow = page.locator("zk=.z-treerow-selected");
	const distanceToViewBottom = async () => {
		const bodyBox = (await body.boundingBox())!;
		const rowBox = (await selectedRow.boundingBox())!;
		const viewBottom = bodyBox.y + (await prop(body, "clientTop")) + (await prop(body, "clientHeight"));
		return viewBottom - (rowBox.y + rowBox.height);
	};
	const message = "the tree should scroll just enough to show the selected row at its bottom";
	await addUnderBottom.click();
	await expect.poll(async () => Math.abs(await distanceToViewBottom()), { message }).toBeLessThanOrEqual(1);
	await addUnderBottom.click();
	await expect(addedRows).toHaveCount(2); // the click's change has arrived
	await expect.poll(async () => Math.abs(await distanceToViewBottom()), { message }).toBeLessThanOrEqual(1);
	await addUponTop.click();
	await addUponTop.click();
	await expect(addedRows).toHaveCount(4); // the click's change has arrived
	await expect(measure(body, "scrollTop")).toBe(0);
});
