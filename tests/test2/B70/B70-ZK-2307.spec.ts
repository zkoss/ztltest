import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2307Test.scala.
test("B70-ZK-2307", async ({ page }) => {
	await runZTL();
	// don't support opera
	const originW = page.viewportSize()!.width;
	const originH = page.viewportSize()!.height;
	await windowResizeTo(500, originH);
	const header = page.locator("zk=$h5"); // the second listbox's "555" header
	const cell = page.locator("zk=$i5"); // the cell under it in the first row
	const cellLeft = (await cell.boundingBox())!.x;
	await expect
		.poll(async () => Math.abs((await header.boundingBox())!.x - cellLeft), {
			message: "the list head and its cell should start on the same vertical line",
		})
		.toBeLessThanOrEqual(0.5);

	await windowResizeTo(originW, originH);
});
