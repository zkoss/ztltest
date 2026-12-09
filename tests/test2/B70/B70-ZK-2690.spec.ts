import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2690Test.scala.
ignoreBrowsers("ios,android");
test("B70-ZK-2690", async ({ page }) => {
	await runZTL();
	const grid = page.locator("zk=@grid");
	const auxheader = page.locator("zk=.z-auxheader").nth(1); // the first "2015" header
	await nativeFrozenScroll(grid, 300);
	await expect(measure(auxheader, "width")).toBeLessThan(1);
	await nativeFrozenScroll(grid, -300);
	await expect(measure(auxheader, "width")).toBeGreaterThan(1);
});
