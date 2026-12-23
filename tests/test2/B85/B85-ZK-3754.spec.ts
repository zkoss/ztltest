import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3754Test.scala.
test("B85-ZK-3754", async ({ page }) => {
	await runZTL();
	const nav = page.locator("zk=.z-nav:eq(0)"); // "Nav 1"
	const navWidth = await measure(nav, "outerWidth");
	await page.locator("zk=@button").click();
	await waitResponse(); // the check below must see the reply
	await expect(measure(nav, "outerWidth")).toBe(navWidth);
});
