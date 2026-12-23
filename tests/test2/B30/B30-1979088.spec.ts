import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1979088Test.scala.
test("B30-1979088", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@button").click();
	// the paging above the list
	await expect(page.locator("zk=.z-paging:eq(0)")).toHaveCSS("background-color", "rgb(255, 0, 0)"); // red
	// the paging below the list
	await expect(page.locator("zk=.z-paging:eq(1)")).toHaveCSS("background-color", "rgb(255, 0, 0)"); // red
});
