import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2911385Test.scala.
test("B50-2911385", async ({ page }) => {
	await runZTL();
	const menupopup = page.locator("zk=.z-menupopup");
	await page.locator("zk=@menu > .z-menu-content").hover();
	await expect(menupopup).toBeVisible();

	await page.locator("zk=@menuitem:first").click(); // the menuitem in the menupopup
	await expect(menupopup).toBeHidden();
});
