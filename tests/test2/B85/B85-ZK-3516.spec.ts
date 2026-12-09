import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3516Test.scala.
// Not ignored on Chrome or Firefox: the ignore gave no reason, and the test passes there.
ignoreBrowsers("ios", "ZK refits sizes on a phone or tablet only when it rotates, and this test resizes the window");
test("B85-ZK-3516", async ({ page }) => {
	await runZTL();
	const splitter = page.locator("zk=.z-splitter-outer");
	const verify = async (wSplitter: number) => {
		await expectEqualWithin(wSplitter, measure(splitter, "width"), 1);
		await expectEqualWithin(
			measure(page.locator("zk=.z-div:eq(1)"), "width"), // the div that holds the hbox
			measure(page.locator("zk=.z-hbox"), "width"),
			1,
		);
	};
	const wSplitter = await measure(splitter, "width");

	await windowResizeTo(200, 800);
	await verify(wSplitter);

	await windowResizeTo(1400, 800);
	await verify(wSplitter);

	await windowResizeTo(1100, 800);
	await verify(wSplitter);

	await windowResizeTo(1100, 600);
	await verify(wSplitter);

	await windowResizeTo(1100, 400);
	await verify(wSplitter);
});
