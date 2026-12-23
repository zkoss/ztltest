import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3718Test.scala.
test("B85-ZK-3718", async ({ page }) => {
	await runZTL();
	const height = await measure(page.locator("zk=@vlayout"), "height"); // 500px
	const lastDiv = page.locator("zk=.z-vlayout-inner:last");
	const lastDivBottom = (await measure(lastDiv, "offsetTop")) + (await measure(lastDiv, "height"));
	await expectEqualWithin(height, lastDivBottom, 3);
	// NOTE: The tolerance of 3px is due to floating-point arithmetic imprecision (addition could overflow or underflow).
	// The tolerance shouldn't be made bigger than 3px.
});
