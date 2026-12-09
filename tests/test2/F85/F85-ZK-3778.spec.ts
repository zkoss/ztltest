import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F85/F85_ZK_3778Test.scala.
test("F85-ZK-3778", async ({ page }) => {
	await runZTL();
	await dragAndDrop(page.locator("zk=.z-slider-button:eq(0)"), { x: 0, y: 99 });
	await dragAndDrop(page.locator("zk=.z-slider-button:eq(1)"), { x: 0, y: 99 });
	await expect(getZKLog()).toBe("false\ntrue");
});
