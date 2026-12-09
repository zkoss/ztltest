import { expect, test } from "@ztl";
declare const zk: any;

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3184Test.scala.
test("B80-ZK-3184", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-button").click();
	const target = page.locator('zk=.z-grid .z-label:contains("Target")');
	await expect(evaluateWidget(target, (w) => zk(w.$n()).isRealScrollIntoView())).toBe(true);
});
