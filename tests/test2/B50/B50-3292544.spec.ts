import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3292544Test.scala.
test("B50-3292544", async ({ page }) => {
	await runZTL();
	const input = page.locator("zk=@doublespinner").locator("zkn=real"); // its input
	await input.click();
	await input.pressSequentially("0.5");
	await blurField(input);
	await expect(input).toHaveValue("0.5");
});
