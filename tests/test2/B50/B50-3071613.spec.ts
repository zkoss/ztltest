import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3071613Test.scala.
test("B50-3071613", async ({ page }) => {
	await runZTL();
	const box = page.locator("zk=@decimalbox");
	await box.pressSequentially("12.123");
	await blurField(box);
	await expect(box).toHaveValue("12.12");
	await box.clear();
	await box.pressSequentially("12.125");
	await blurField(box);
	await expect(box).toHaveValue("12.13");
});
