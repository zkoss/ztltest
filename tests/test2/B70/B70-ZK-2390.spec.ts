import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2390Test.scala.
test("B70-ZK-2390", async ({ page }) => {
	await runZTL();
	const hlayout = page.locator("zk=@hlayout");
	const win = page.locator("zk=@window");
	const hlayoutRight = (await measure(hlayout, "offsetLeft")) + (await measure(hlayout, "width"));
	const winRight = (await measure(win, "offsetLeft")) + (await measure(win, "outerWidth"));
	expect(winRight, "window should be extended to right edge.").toBe(hlayoutRight);
});
