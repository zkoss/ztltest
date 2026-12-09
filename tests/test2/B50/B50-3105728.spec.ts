import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3105728Test.scala.
test("B50-3105728", async ({ page }) => {
	await runZTL();
	const real = page.locator("zk=.z-datebox").first().locator("zkn=real"); // the first Datebox's input
	const year = page.locator("zk=.z-datebox").nth(1).locator("zkn=real"); // the second Datebox's input, the year
	await real.pressSequentially("1/1");
	await page.locator("zk=.z-label").click();
	await expect
		.poll(async () => {
			const value = await real.inputValue();
			return value.includes(await year.inputValue());
		})
		.toBe(true);
});
