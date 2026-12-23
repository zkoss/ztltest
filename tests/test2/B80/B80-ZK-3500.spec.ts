import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3500Test.scala.
test("B80-ZK-3500", async ({ page }) => {
	await runZTL();
	await expect(page.locator("zk=.z-x-item")).toHaveCount(0);
	await page.locator("zk=.z-chosenbox").click();
	await waitResponse(); // the popup highlights its first option on a timer, and the Enter below picks that option
	const input = page.locator("zk=.z-chosenbox-input");
	await input.pressSequentially("a");
	await input.press("Enter");
	await expect(page.locator("zk=.z-chosenbox-item")).toHaveCount(1);
});
