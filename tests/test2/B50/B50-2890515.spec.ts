import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2890515Test.scala.
test("B50-2890515", async ({ page }) => {
	await runZTL();
	const real = page.locator("zk=$dtbx").locator("zkn=real"); // its input
	const errorbox = page.locator("zk=.z-errorbox");

	await real.click();
	await real.fill("20091102");
	await blurField(real);

	await expect(errorbox, "should not show error with date before (and include) 2009/11/02").toHaveCount(0);

	await real.click();
	await real.fill("20091103");
	await blurField(real);

	await expect(errorbox, "should show error with date after 2009/11/02").toHaveCount(1);
});
