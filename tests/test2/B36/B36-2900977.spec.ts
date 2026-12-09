import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2900977Test.scala.
test("B36-2900977", async ({ page }) => {
	await runZTL();
	const button = page.locator("zk=@button");
	await button.click();
	await button.click();
	await expect(page.locator("zk=@row")).toHaveCount(2); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
