import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3077Test.scala.
test("B80-ZK-3077", async ({ page }) => {
	await runZTL();
	const clickAll = async () => {
		for (let i = 0; i <= 3; i++) {
			await page.locator("zk=.z-listitem-checkbox").nth(i).click();
			await waitResponse(); // the next click, or the checks after the last, must come after its reply
		}
	};
	await clickAll();
	await clickAll();
	await expect(page.locator("zk=.z-listitem-focus")).toHaveCount(1);
	await expect(page.locator("zk=.z-listitem").nth(3)).toContainClass("z-listitem-focus");
});
