import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F85/F85_ZK_3315_cometTest.scala.
test("F85-ZK-3315-comet", async ({ page }) => {
	await runZTL();
	const textbox = page.locator("zk=@textbox");
	const log = getZKLog();
	await textbox.fill("ZTL Test");
	await blurField(textbox);
	await textbox.press("Enter");

	await expect(log, "Injected text should be printed if hook is successful").toContain("[SP] injected.");
	await expect(log, "Injected text should be printed if hook is successful").toContain("[SP] success");
});
