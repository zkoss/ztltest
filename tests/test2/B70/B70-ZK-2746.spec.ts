import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2746Test.scala.
test("B70-ZK-2746", async ({ page }) => {
	await runZTL(`<include src="/test2/B70-ZK-2746.zul"/>`);
	await page.locator("zk=@button:first").click(); // the "Wrong value" button for textbox1
	await page.locator("zk=@button:last").click(); // the "Wrong value" button for textbox2
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(2);
});
