import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3794Test.scala.
test("B85-ZK-3794", async ({ page }) => {
	await runZTL();
	const textVal = await page.locator("zk=.z-textbox").inputValue();
	const label = page.locator("zk=.z-label:eq(1)"); // the "gjpqy" after the Textbox
	await expect(label).toContainText(textVal);
});
