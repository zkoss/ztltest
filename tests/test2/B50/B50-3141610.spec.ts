import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3141610Test.scala.
test("B50-3141610", async ({ page }) => {
	await runZTL();
	const cb = page.locator("zk=@checkbox");
	const menubar = page.locator("zk=@menubar");
	const right = menubar.locator("zkn=right"); // its scroll-right button
	const left = menubar.locator("zkn=left"); // its scroll-left button
	await expect(right).toBeHidden();
	await expect(left).toBeHidden();
	await cb.locator("zkn=cnt").click(); // its label
	await expect(right).toBeVisible();
	await expect(left).toBeVisible();
});
