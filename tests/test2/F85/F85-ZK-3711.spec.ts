import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F85/F85_ZK_3711Test.scala.
test("F85-ZK-3711", async ({ page }) => {
	await runZTL();
	const btns = page.locator("zk=@button");
	await btns.nth(1).click(); // push page 2
	await btns.nth(3).click(); // push page 4
	await btns.nth(7).click(); // replace page 3
	await expect(page).toHaveURL(/#p3$/); // the click's change has arrived

	const tabbox = page.locator("zk=@tabbox");
	await page.goBack();
	await expect(attr(tabbox, "selectedIndex")).toBe(1); // page 2
	await page.goForward();
	await expect(attr(tabbox, "selectedIndex")).toBe(2); // page 3
});
