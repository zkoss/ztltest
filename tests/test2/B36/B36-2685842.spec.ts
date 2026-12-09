import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2685842Test.scala.
test("B36-2685842", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=.z-window:contains(My First Window)").first()).toBeAttached();
	await expect(page.locator("zk=.z-panel:contains(My First Panel)")).toHaveCount(1);
});
