import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3589Test.scala.
test("B85-ZK-3589", async ({ page }) => {
	await runZTL();
	const lbl = page.locator("zk=@label");
	const top = page.locator("zk=$btnTop");
	const bottom = page.locator("zk=$btnBottom");
	await lbl.click();

	// To the bottom and click something
	await bottom.scrollIntoViewIfNeeded();
	await bottom.click();

	// To the top
	await top.scrollIntoViewIfNeeded();
	await waitResponse(); // the check below must see ZK's handling of the scroll
	await expect(page.locator("zk=@popup"), "The popup still appears!").toBeHidden();
});
