import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1825896Test.scala.
test("B30-1825896", async ({ page }) => {
	await runZTL();
	const column = page.locator("zk=.z-column:eq(3)");
	const colWidth = await measure(column, "width");
	await dragdropTo(column, { x: colWidth - 2, y: 5 }, { x: Math.trunc(colWidth / 2), y: 5 });
	const datebox = page.locator("zk=.z-row-inner:eq(3)").locator("zk=.z-datebox");
	await expect
		.poll(
			async () => {
				const columnBox = (await column.boundingBox())!;
				// where the datebox stops showing: its right edge, or that of an ancestor that cuts it off
				const dateboxRight = await datebox.evaluate((box) => {
					let right = box.getBoundingClientRect().right;
					for (let el = box.parentElement; el; el = el.parentElement)
						if (getComputedStyle(el).overflowX !== "visible")
							right = Math.min(right, el.getBoundingClientRect().right);
					return right;
				});
				return dateboxRight - (columnBox.x + columnBox.width);
			},
			{ message: "the datebox should not show past its column" },
		)
		.toBeLessThanOrEqual(1);
});
