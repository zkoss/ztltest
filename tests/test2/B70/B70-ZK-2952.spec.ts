import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2952Test.scala.
test("B70-ZK-2952", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-textbox").click();
	await page.locator("body").click();
	await waitResponse(); // the error box fades in, and a click on it during the fade can be lost
	const errorbox = page.locator("zk=.z-errorbox");
	await errorbox.locator("zk=.z-errorbox-close").click();
	await expect(errorbox).toBeHidden();
});
