import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1876991Test.scala.
test("B30-1876991", async ({ page }) => {
	await runZTL();
	const myIntbox = page.locator("zk=$myIntbox");
	await myIntbox.pressSequentially("100");
	await blurField(myIntbox);
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(0);

	await myIntbox.fill("-100");
	await blurField(myIntbox);
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(1);
});
