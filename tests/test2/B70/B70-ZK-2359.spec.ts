import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2359Test.scala.
test("B70-ZK-2359", async ({ page }) => {
	await runZTL();
	const check = async (input: Locator) => {
		const value = (await input.getAttribute("value"))!;
		for (let i = 1; i <= 5; i++) {
			await page.waitForTimeout(300); // the value is sampled 300 ms apart
			await expect(input, "value should be the same. it means no flickering.").toHaveAttribute("value", value);
		}
	};

	for (const mesh of ["@listbox", "@grid", "@tree"]) {
		const btn = page.locator(`zk=${mesh}`).locator("zk=.z-paging-button").nth(2); // its paging's next button
		for (let i = 0; i < 3; i++) {
			// its centre: a point near the corner misses the rounded button (Firefox cuts the point to whole pixels)
			await btn.click();
			await waitResponse(); // the next click and the check need the reply, which redraws a listbox or tree
		}
		await check(page.locator(`zk=${mesh}`).locator("zk=.z-paging-input"));
	}
});
