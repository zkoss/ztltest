import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3143Test.scala.
test("B80-ZK-3143", async ({ page }) => {
	await runZTL();
	const elements = page.locator("zk=.z-listitem-checkbox");
	const items = [elements.nth(0), elements.nth(5)];
	for (const item of items) await item.click({ modifiers: ["Shift"] });
	await expect.poll(() => page.evaluate(() => window.getSelection()!.toString())).toBe("");
});
