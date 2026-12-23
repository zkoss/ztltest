import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3217Test.scala.
test("B80-ZK-3217", async ({ page }) => {
	await runZTL();
	const db = page.locator("zk=@datebox");
	const clientHeight = await prop(page.locator("html"), "clientHeight");
	const offset = (await measure(db, "offsetTop")) + (await measure(db, "outerHeight")) - clientHeight;
	const button = page.locator("zk=.z-datebox-button");
	await page.mouse.wheel(0, offset);
	await button.click();
	const popup = page.locator("zk=.z-datebox-popup");
	const orgHeight = await measure(popup, "positionTop");
	await page.waitForTimeout(300); // the popup must stay where it is for 300 ms
	await expect(measure(popup, "positionTop")).toBe(orgHeight);
});
