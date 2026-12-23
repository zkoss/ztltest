import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2078163Test.scala.
test("B35-2078163", async ({ page }) => {
	await runZTL();
	const spinner = page.locator("zk=.z-spinner");
	const real = spinner.locator("zkn=real"); // its input
	await page.locator("zk=@button").click();
	await expect(real).toHaveValue("1"); // the click's change has arrived
	await spinner.locator("zkn=btn-up").click(); // its up button
	await expect(real).toHaveValue("3");
});
