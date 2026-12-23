import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2652Test.scala.
test("B70-ZK-2652", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@chosenbox").click();
	await waitResponse(); // the popup's slide leaves no mark when it ends, and its position is read below
	const popup = page.locator("zk=.z-chosenbox-popup");
	const originTop = await measure(popup, "positionTop");

	await verScroll(page.locator("zk=@window"), 70);
	await expect(measure(popup, "positionTop")).toBeLessThan(originTop);
});
