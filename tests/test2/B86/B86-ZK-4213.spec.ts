import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_4213Test.scala.
ignoreBrowsers("ios", "ZK refits sizes on a phone or tablet only when it rotates, and this test resizes the window");
test("B86-ZK-4213", async ({ page }) => {
	await runZTL();
	const grid = page.locator("zk=.z-grid");
	const verifyWidth = async () => {
		const columns = page.locator("zk=.z-columns").locator(":scope > *");
		// the three columns, and the header cell over the scrollbar
		const columnsWidth =
			(await measure(columns.nth(0), "outerWidth")) +
			(await measure(columns.nth(1), "outerWidth")) +
			(await measure(columns.nth(2), "outerWidth")) +
			(await measure(columns.nth(3), "outerWidth"));
		await expectEqualWithin(columnsWidth, measure(grid, "outerWidth"), 2);
	};
	await verifyWidth();
	await windowResizeTo(800, 800);
	await verifyWidth();
	await verScroll(grid, 100);
	await expect(page.locator("zk=.z-row").last()).toBeInViewport(); // the scrolled-to rows have arrived
	await verifyWidth();
});
