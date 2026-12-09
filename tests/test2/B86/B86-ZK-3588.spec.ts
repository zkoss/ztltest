import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_3588Test.scala.
test("B86-ZK-3588", async ({ page }) => {
	await runZTL();
	const button = page.locator("zk=.z-button");
	await button.click();
	await expect(page.locator("zk=.z-listheader:contains(4)")).toHaveCount(1); // the click's change has arrived
	await expectEqualWithin(
		measure(page.locator("zk=.z-listheader:eq(0)"), "width"),
		measure(page.locator("zk=.z-frozen-body:eq(0)"), "width"), // the Listbox's frozen area
		2,
	);
	await expectEqualWithin(
		measure(page.locator("zk=.z-column:eq(0)"), "width"),
		measure(page.locator("zk=.z-frozen-body:eq(1)"), "width"), // the Grid's frozen area
		2,
	);

	await nativeFrozenScroll(page.locator("zk=.z-listbox"), 600);
	await nativeFrozenScroll(page.locator("zk=.z-grid"), 600);
	await button.click();
	await expect(measure(page.locator("zk=.z-listheader-content:contains(5)"), "width")).toBeGreaterThan(0);
	await expect(measure(page.locator("zk=.z-column-content:contains(5)"), "width")).toBeGreaterThan(0);
});
