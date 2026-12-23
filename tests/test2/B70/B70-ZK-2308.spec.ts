import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2308Test.scala.
test("B70-ZK-2308", async ({ page }) => {
	await runZTL();
	const input = page.locator("zk=.z-datebox-input");
	await input.click({ position: { x: 3, y: 2 } });
	await input.press("Alt+ArrowDown");
	const popup = page.locator("zk=.z-datebox-popup");
	await expect(popup, "should see datebox popup.").toHaveCount(1);
	await input.press("ArrowDown");
	await input.press("Escape");
	await expect(popup, "should see datebox popup closed.").toBeHidden();
});
