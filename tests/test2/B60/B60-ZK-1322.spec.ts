import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1322Test.scala.
test("B60-ZK-1322", async ({ page }) => {
	await runZTL();
	await page.locator("zk=@timebox").click();
	const timebox = page.locator("zk=.z-timebox").locator("zkn=real"); // its input
	await caretToLineStart(timebox);
	await timebox.pressSequentially("122222");
	await page.locator("zk=@button").click();
	await expect(timebox).toHaveValue("");
});
