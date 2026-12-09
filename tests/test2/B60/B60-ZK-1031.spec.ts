import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1031Test.scala.
test("B60-ZK-1031", async ({ page }) => {
	await runZTL();
	const sbx = page.locator("zk=$sbx");
	const lbxItems = page.locator("zk=$lbx").locator("zk=@listitem");
	await sbx.selectOption({ index: 1 });
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-window-modal"), "No exception").toHaveCount(0);
	await page.locator("zk=@button").click();
	for (let i = 1; i <= 5; i++) {
		await expect(prop(page.locator("zk=$lb" + i), "innerHTML"), "Select index in label " + i + " should be 1").toBe(
			"1",
		);
	}
});
