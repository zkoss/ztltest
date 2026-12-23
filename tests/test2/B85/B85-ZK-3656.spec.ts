import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3656Test.scala.
test("B85-ZK-3656", async ({ page }) => {
	await runZTL();
	const headerCm = page.locator("zk=.z-listheader-checkable:eq(0)"); // the header's select-all checkbox
	await headerCm.click();
	await expect(headerCm, "The header checkbox status is wrong. (It should be checked)").toContainClass(
		"z-listheader-checked",
	);

	const rowHeight = await measure(page.locator("zk=.z-listitem").first(), "outerHeight");
	const listBody = page.locator("zk=@listbox .z-listbox-body");
	const cm = page.locator("zk=.z-listitem-checkbox > i");
	await listBody.hover();
	await page.mouse.wheel(0, rowHeight * 17); // just shows item 20
	await expect(cm.nth(20), "The 20th checkbox status is wrong. (It should be checked)").toBeVisible();

	await page.mouse.wheel(0, rowHeight * (40 - 17)); // just shows item 44
	await expect(cm.nth(44), "The 44th checkbox status is wrong. (It should be checked)").toBeVisible();
});
