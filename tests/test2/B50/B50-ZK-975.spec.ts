import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_975Test.scala.
test("B50-ZK-975", async ({ page }) => {
	await runZTL();
	const width0 = measure(page.locator("zk=.z-textbox:eq(0)"), "width"); // "Textbox 1"
	const width1 = measure(page.locator("zk=.z-textbox:eq(1)"), "width"); // the rounded "Textbox 2" with hflex
	const width2 = measure(page.locator("zk=.z-textbox:eq(2)"), "width"); // the rounded "Textbox 2" 100% wide

	await expectEqualWithin(width0, width1, 10);
	await expectEqualWithin(width0, width2, 10);
	await expectEqualWithin(width1, width2, 10);
});
