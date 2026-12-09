import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3147909Test.scala.
test("B50-3147909", async ({ page }) => {
	await runZTL();
	const inner = page.locator("zk=$inner");
	await dragdropTo(inner, { x: 3, y: 3 }, { x: 10, y: 3 });
	await expectEqualWithin(measure(inner, "height"), prop(page.locator("zk=$h"), "textContent"), 1);
	await expectEqualWithin(100, prop(page.locator("zk=$w"), "textContent"), 1);
});
