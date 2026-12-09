import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_4035Test.scala.
test("B86-ZK-4035", async ({ page }) => {
	await runZTL();
	await windowResizeTo(500, 500);
	const slidersWidth =
		(await measure(page.locator("zk=$s1"), "width")) + (await measure(page.locator("zk=$s2"), "width")) + 10;
	await expectEqualWithin(slidersWidth, measure(page.locator("body"), "width"), 5);
});
