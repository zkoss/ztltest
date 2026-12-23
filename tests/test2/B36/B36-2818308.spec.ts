import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2818308Test.scala.
test("B36-2818308", async ({ page }) => {
	await runZTL();
	const body = page.locator("zk=$tree").locator("zkn=body"); // its scrolling area
	const addUnderBottom = page.locator('zk=@button[label="add under bottom"]');
	const addUponTop = page.locator('zk=@button[label="add upon top"]');
	const testRows = page.locator("zk=.z-treerow:contains(test)");
	const selectedRowAtViewBottom = async () => {
		const viewBottom =
			(await body.boundingBox())!.y + (await prop(body, "clientTop")) + (await prop(body, "clientHeight"));
		const rowBox = (await page.locator("zk=.z-treerow-selected").boundingBox())!;
		const distanceToViewBottom = viewBottom - (rowBox.y + rowBox.height);
		return distanceToViewBottom >= -1 && distanceToViewBottom <= 1;
	};

	await addUnderBottom.click();
	await expect
		.poll(selectedRowAtViewBottom, {
			message: "the tree should scroll just enough to show the selected row at its bottom",
		})
		.toBe(true);
	await addUnderBottom.click();
	await expect(testRows).toHaveCount(2); // the click's row has arrived
	await expect
		.poll(selectedRowAtViewBottom, {
			message: "the tree should scroll just enough to show the selected row at its bottom",
		})
		.toBe(true);
	await addUponTop.click();
	await addUponTop.click();
	await expect(testRows).toHaveCount(4); // the second click's row has arrived
	await expect(measure(body, "scrollTop")).toBe(0);
});
