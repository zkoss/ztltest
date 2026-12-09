import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3411Test.scala.
test("B80-ZK-3411", async ({ page }) => {
	await runZTL();
	await expect(measure(page.locator("zk=.z-grid"), "outerHeight")).toBe(
		await measure(page.locator("zk=.z-window-content"), "height"),
	);
});
