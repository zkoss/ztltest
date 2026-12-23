import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2077989_1Test.scala.
test("B35-2077989-1", async ({ page }) => {
	await runZTL(`<include src="/test2/B35-2077989.zul"/>`);
	const win = page.locator("zk=$win");
	await expect(win).toBeVisible();
	await win.locator("zkn=min").click(); // its minimize button
	await expect(win).toBeHidden();
});
