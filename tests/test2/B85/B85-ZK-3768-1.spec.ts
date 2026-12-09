import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3768_1Test.scala.
test("B85-ZK-3768-1", async ({ page }) => {
	await runZTL(`<include src="/test2/B85-ZK-3768.zul"/>`);
	const toggle = page.locator("zk=@button:eq(1)"); // "toggle display"
	const name = page.locator("zk=@listheader:eq(0)"); // "Name"
	await toggle.click();
	await expect(name).toBeHidden(); // the click's change has arrived

	const listheader = page.locator("zk=@listheader:eq(1)"); // "Gender"
	const width0 = await measure(listheader, "outerWidth");
	const height0 = await measure(listheader, "outerHeight");
	await dragdropTo(
		listheader,
		{ x: width0 - 2, y: Math.trunc(height0 / 2) },
		{ x: width0, y: Math.trunc(height0 / 2) },
	);
	await waitResponse(); // on iOS, ZK ignores clicks for 500 ms after a drag

	await page.locator("zk=@button:eq(0)").click(); // "invalidate"

	await toggle.click();
	await expect(name).toBeVisible(); // the click's change has arrived

	await expect(measure(name, "width")).toBe(150);
});
