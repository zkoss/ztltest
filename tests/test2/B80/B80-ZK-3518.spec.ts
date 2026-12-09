import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3518Test.scala.
test("B80-ZK-3518", async ({ page }) => {
	await runZTL();
	// 3 px inside each top-left corner: at 0,0 a pointer can press the element's edge or what lies beside it
	const at = { sourcePosition: { x: 3, y: 3 }, targetPosition: { x: 3, y: 3 } };
	const dropDiv = page.locator("zk=.z-div:eq(1)"); // the red-bordered div
	const count = page.locator("zk=.z-label:eq(1)"); // the count at the bottom
	await page.locator("zk=.z-groupbox-content").dragTo(dropDiv, at);
	await expect(count).toHaveText("1");
	await page.locator("zk=.z-div:eq(0)").dragTo(dropDiv, at); // the orange div
	await expect(count).toHaveText("2");
});
