import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2922Test.scala.
test("B70-ZK-2922", async ({ page }) => {
	await runZTL();
	const intb = page.locator("zk=.z-intbox").first(); // the first intbox
	const eb = page.locator("zk=.z-errorbox");
	await intb.click();
	await waitResponse(); // the click's focus handling ends on a timer, and a Tab before it skips the blur's checks
	await intb.press("Tab");
	await expect(eb).toHaveCount(1);
	for (let i = 1; i <= 5; i++) {
		await intb.click();
		await waitResponse(); // the check below must see the reply
		await expect(eb).toHaveCount(2);
		await intb.press("Tab");
		await waitResponse(); // the check below must see the reply
		await expect(eb).toHaveCount(2);
	}
});
