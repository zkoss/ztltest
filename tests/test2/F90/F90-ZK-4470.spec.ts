import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F90/F90_ZK_4470Test.scala.
test("F90-ZK-4470", async ({ page }) => {
	await runZTL();
	const testOverflow = (elem: Locator) =>
		expect
			.poll(async () => (await measure(elem, "scrollWidth")) <= (await measure(elem, "outerWidth")), {
				message: "The content is overflowed!",
			})
			.toBe(true);
	// a header's content box
	const cave = (header: string) => page.locator(`zk=${header}`).locator("zkn=cave");
	const listheaders = [0, 1, 2, 3, 23];

	await testOverflow(cave("@treecol:eq(0)"));
	await testOverflow(cave("@treecol:eq(1)"));

	for (const i of listheaders) await testOverflow(cave(`@listheader:eq(${i})`));

	await page.locator("zk=@listheader:eq(3)").click();
	await waitResponse(); // the checks below must see the reply

	for (const i of listheaders) await testOverflow(cave(`@listheader:eq(${i})`));
});
