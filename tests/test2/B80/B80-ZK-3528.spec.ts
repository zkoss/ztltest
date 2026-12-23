import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3528Test.scala.
test("B80-ZK-3528", async ({ page }) => {
	await runZTL();
	const focusElem = page.locator("zk=.z-focus-a"); // the Listbox's keyboard focus anchor
	const log = getZKLog();
	await page.locator("zk=@listitem").first().click();
	await expect(focusElem).toBeFocused();
	await focusElem.press("Enter");
	await expect(page.locator("zk=.z-listitem")).toHaveCount(0);
	await expect(focusElem).toBeFocused();
	await focusElem.press("Escape");
	await expect(log).toContain("[KeyEvent onCancel <Listbox ");
	await expect(focusElem).toBeFocused();
	await closeZKLog();
	await expect(log).toBe("");
	await focusElem.press("Enter");
	await expect(log).toContain("[KeyEvent onOK <Listbox ");
});
