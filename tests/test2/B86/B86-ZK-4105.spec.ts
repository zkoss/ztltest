import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B86/B86_ZK_4105Test.scala.
test("B86-ZK-4105", async ({ page }) => {
	await runZTL();
	const comboInput = page.locator("zk=@combobox input");
	const log = getZKLog();
	await comboInput.pressSequentially("-abc");
	await comboInput.press("Tab");
	await expect(log).toBe("(empty)");
	await closeZKLog();

	await comboInput.focus();
	await comboInput.press("ArrowLeft");
	await comboInput.press("ArrowLeft");
	await comboInput.press("ArrowLeft");
	await comboInput.press("ArrowLeft");
	await comboInput.press("Delete");
	await comboInput.press("Tab");
	await expect(log).not.toBe(""); // the change's log line has arrived
	await expect(log).not.toBe("(empty)");
});
