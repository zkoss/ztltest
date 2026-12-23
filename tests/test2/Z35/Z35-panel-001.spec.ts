import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z35/Z35_panel_001Test.scala.
test("Z35-panel-001", async ({ page }) => {
	await runZTL();
	const header = page.locator("zk=.z-panel-header");
	const panel = page.locator("zk=.z-panel");
	await expect(header).toHaveCount(0);
	await page.locator("zk=$btn1").click();

	await expect(header).toHaveCount(1);
	await expect(header).toHaveText("Panel Component");

	await expect(page.locator("zk=.z-panelchildren")).toHaveCount(1);
	await page.locator("zk=$btn2").click();
	await expect(panel).not.toContainClass("z-panel-noborder");

	const w = await measure(panel, "outerWidth");
	await page.locator("zk=$btn4").click();
	await expect(measure(panel, "outerWidth")).not.toBe(w);
});
