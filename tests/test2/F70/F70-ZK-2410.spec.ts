import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F70/F70_ZK_2410Test.scala.
// Not ignored on Firefox: the ignore was for a test-tool problem.
test("F70-ZK-2410", async ({ page, browserName }) => {
	await runZTL();
	const input = page.locator("zk=.z-paging-input");
	await input.click();
	// Safari (WebKit) tabs between text fields only; Alt+Tab moves to every control.
	await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
	await page.keyboard.press("Enter");
	await expect(input).toHaveValue("2");
});
