import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3207Test.scala.
test("B80-ZK-3207", async ({ page }) => {
	await runZTL();
	const groupbox = page.locator("zk=.z-groupbox");
	const h = await prop(groupbox, "offsetHeight");

	await page.locator("zk=.z-button").click();
	await waitResponse(); // the check below must see the reply

	await expect(prop(groupbox, "offsetHeight")).toBe(h);
});
