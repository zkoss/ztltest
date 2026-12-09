import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3011489Test.scala.
test("B50-3011489", async ({ page }) => {
	await runZTL(
		`<zk><decimalbox format="##0.00%" value="3.5"/>
			<button label="blur"/></zk>`,
	);
	const decimalbox = page.locator("zk=@decimalbox");
	await decimalbox.fill("3.5");
	await blurField(decimalbox);
	await expect(decimalbox).toHaveValue("350.00%");
});
