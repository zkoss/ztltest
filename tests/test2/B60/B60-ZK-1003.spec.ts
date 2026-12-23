import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1003Test.scala.
test("B60-ZK-1003", async ({ page }) => {
	await runZTL();
	await expect(
		page.locator("zk=.z-panel .z-toolbar-panel"),
		"should see two Toolbar below the 'Panel Content'",
	).toHaveCount(2);
});
