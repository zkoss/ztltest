import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_4219Test.scala.
test("B86-ZK-4219", async ({ page }) => {
	await runZTL();
	const header = page.locator("zk=.z-column").nth(1);
	// the separator between column 2 and 3, at the column's right edge
	const clickPosition = { x: (await measure(header, "width")) - 1, y: 1 };
	await header.dblclick({ position: clickPosition });
	await page.locator("zk=.z-button").nth(0).click(); // "check synchronized"
	await expect(getZKLog()).toBe("true");
});
