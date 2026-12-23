import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2293Test.scala.
test("B70-ZK-2293", async ({ page }) => {
	await runZTL();
	const btn = page.locator("zk=.z-bandbox-button");
	const popup = page.locator("zk=.z-bandbox-popup");
	await btn.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and ZK ignores a click on the button until then
	const w1 = await measure(popup, "width");
	await btn.click();
	await expect(popup).toBeHidden(); // the popup has closed

	await btn.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and ZK ignores a click on the button until then
	const w2 = await measure(popup, "width");
	await btn.click();
	expect(w1, "the width of popup in two times should be the same.").toBe(w2);
});
