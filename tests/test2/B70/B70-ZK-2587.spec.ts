import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2587Test.scala.
test("B70-ZK-2587", async ({ page }) => {
	await runZTL();
	const label = page.locator("zk=.z-tabpanel .z-label");
	const tab = page.locator("zk=.z-tab");
	await label.dragTo(tab);
	await expect(page.locator("zk=.z-tab .z-tab-text")).toHaveText("dropped: 'in tabbox'");
});
