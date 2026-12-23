import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3337441Test.scala.
// Not ignored on Chrome or Safari: the ignore gave no reason, and the test passes there.
test("B50-3337441", async ({ page }) => {
	await runZTL();
	const listitems = page.locator("zk=.z-listitem");
	await listitems.nth(1).click();
	await listitems.nth(1).click();
	await listitems.nth(3).click({ modifiers: ["Shift"] });
	await expect(page.locator("zk=.z-listitem-selected")).toHaveCount(1);
});
