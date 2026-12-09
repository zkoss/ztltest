import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3221Test.scala.
test("B80-ZK-3221", async ({ page }) => {
	await runZTL();
	const item = page.locator("zk=.z-listitem");
	await dragAndDrop(item, { x: 20, y: 20 });
	await expect(getZKLog()).toBe("true");
});
