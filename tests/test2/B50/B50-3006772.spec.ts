import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3006772Test.scala.
test("B50-3006772", async ({ page }) => {
	await runZTL();
	const icon = page.locator("zk=@treerow").first().locator("zkn=icon"); // "1"'s open/close arrow
	await page.locator("zk=@treecell:contains(1.1.1)").click();
	await icon.click();
	await icon.click();
	await page.locator("zk=@treecell:contains(1.1.2)").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=tr.z-treerow-selected")).toHaveCount(1);
});
