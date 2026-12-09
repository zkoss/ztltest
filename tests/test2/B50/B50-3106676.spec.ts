import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3106676Test.scala.
test("B50-3106676", async ({ page }) => {
	await runZTL(
		`<zk>
			<datebox id="dtbx1" constraint="no past" lenient="false"/>
			-> Correct. You cannot select past days.

			<datebox  id="dtbx2" constraint="no empty, no past" lenient="false"/>
			-> Correct. You cannot select past days as well.
		</zk>`,
	);
	const checkCorrect = async (dtbx: Locator) => {
		await dtbx.locator("zkn=btn").click(); // its drop-down button
		const pp = dtbx.locator("zkn=pp"); // its popup
		await expect
			.poll(
				async () => {
					const today = parseInt((await page.locator("zk=.z-calendar-selected").last().textContent())!);
					const yesterday = parseInt(await prop(pp.locator("zk=.z-calendar-disabled").last(), "innerHTML"));
					return today - yesterday == 1 || (today == 1 && 31 - yesterday <= 3);
				},
				{ message: "the last unselectable date should be yesterday" },
			)
			.toBe(true);
	};

	await checkCorrect(page.locator("zk=$dtbx1"));
	await checkCorrect(page.locator("zk=$dtbx2"));
});
