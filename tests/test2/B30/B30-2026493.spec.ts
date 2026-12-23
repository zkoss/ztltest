import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2026493Test.scala.
test("B30-2026493", async ({ page }) => {
	await runZTL();
	const body = await measure(page.locator("zk=tbody:eq(0)"), "outerHeight"); // the list's rows
	const paging = await measure(page.locator("zk=.z-paging").locator("xpath=.."), "outerHeight"); // the list's paging area
	const listbox = await measure(page.locator("zk=div.z-listbox"), "outerHeight");
	await expectEqualWithin(listbox, body + paging, 3); // float point number
});
