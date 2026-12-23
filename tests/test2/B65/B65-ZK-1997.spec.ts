import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1997Test.scala.
test("B65-ZK-1997", async ({ page }) => {
	await runZTL();
	const panel = page.locator("zk=.z-panel").first(); // "Random Wikipedia"
	await panel.dragTo(panel, { sourcePosition: { x: 2, y: 2 }, targetPosition: { x: 10, y: 10 } });
	await waitResponse(); // the check below must see a dialog the drop would open
	await expect(page.locator("zk=.z-window"), "You should not see any dialog.").toHaveCount(0);
});
