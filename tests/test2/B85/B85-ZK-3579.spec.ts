import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3579Test.scala.
test("B85-ZK-3579", async ({ page }) => {
	await runZTL();
	// the "400px" Combobutton's content
	const content = page.locator("zk=@combobutton:eq(0) .z-combobutton-content");
	await expectEqualWithin(400, measure(content, "outerWidth"), 4);
});
