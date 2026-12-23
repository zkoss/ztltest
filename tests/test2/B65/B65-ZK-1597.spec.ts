import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1597Test.scala.
test("B65-ZK-1597", async ({ page }) => {
	await runZTL();
	const position = { x: 2, y: 2 };
	const src = page.locator("zk=.z-tab:contains(Items)");
	const target = page.locator("zk=.z-tab:contains(tab 1)");
	await src.dragTo(target, { sourcePosition: position, targetPosition: position });
	await expect(
		page.locator("zk=.z-tab:eq(0)"),
		"The tab 'Items' should be selected and the content displays the first tabpanel.",
	).toHaveText("Items");
	await expect(
		page.locator("zk=.z-tabpanel:eq(0) .z-label:contains(1)"),
		"The tab 'Items' should be selected and the content displays the first tabpanel.",
	).toHaveCount(1);
});
