import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3589_1Test.scala.
test("B85-ZK-3589-1", async ({ page }) => {
	await runZTL(`<include src="/test2/B85-ZK-3589.zul"/>`);
	await page.mouse.wheel(0, 300);
	await expect(measure(page.locator("html"), "scrollTop")).toBe(300); // the scroll has finished
	const lbl = page.locator("zk=@label");
	await lbl.click();
	const popup = page.locator("zk=@popup");
	await expect(popup, "The popup should appear!").toBeVisible();

	// Click the button that below the red line area
	await page.locator("zk=$btnFixed").click();
	await expect(popup, "The popup still appears!").toBeHidden();
});
