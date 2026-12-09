import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3777Test.scala.
test("B85-ZK-3777", async ({ page }) => {
	await runZTL();
	await dragdropTo(page.locator("zk=.z-slider-button"), { x: 5, y: 5 }, { x: 5, y: 100 });
	await expect(getZKLog(), "Zklog should contain 'Test'.").toContain("Test");
});
