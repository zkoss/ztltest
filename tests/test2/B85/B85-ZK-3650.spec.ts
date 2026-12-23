import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3650Test.scala.
test("B85-ZK-3650", async ({ page }) => {
	await runZTL();
	const up = page.locator("zk=.z-spinner-icon.z-spinner-up").first(); // the Spinner's up arrow
	const input = page.locator("zk=.z-spinner-input");
	const textbox = page.locator("zk=.z-textbox");
	await up.click();
	await expect(input).toHaveValue("1");
	await expect(textbox).toHaveValue("1");
	await page.locator("body").click();
	await up.click();
	await expect(input).toHaveValue("2");
	await expect(textbox).toHaveValue("2");
});
