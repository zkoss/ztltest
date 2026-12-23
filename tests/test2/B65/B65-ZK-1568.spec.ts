import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1568Test.scala.
test("B65-ZK-1568", async ({ page }) => {
	await runZTL();
	const message = "Window 1, 3, 4, 5 should be visible while 2 should not";
	await expect(page.locator("zk=.z-window-overlapped:contains(1)"), message).toHaveCount(1);
	await expect(page.locator("zk=.z-window-overlapped:contains(2)"), message).toHaveCount(0);
	await expect(page.locator("zk=.z-window-overlapped:contains(3)"), message).toHaveCount(1);
	await expect(page.locator("zk=.z-window-overlapped:contains(4)"), message).toHaveCount(1);
	await expect(page.locator("zk=.z-window-overlapped:contains(5)"), message).toHaveCount(1);
});
