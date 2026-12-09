import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3170Test.scala.
test("B80-ZK-3170", async ({ page }) => {
	await runZTL();
	await page.locator("zk=.z-icon-caret-down").first().click(); // "Item 2"'s open icon
	await page.locator("zk=@button").click();
	await waitResponse(); // the open below must come after the reply, which disables "Item 2.1"
	await page.locator("zk=.z-icon-caret-right").first().click(); // "Item 2"'s open icon
});
