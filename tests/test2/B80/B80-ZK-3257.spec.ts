import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3257Test.scala.
test("B80-ZK-3257", async ({ page }) => {
	await runZTL();
	const m1 = page.locator("zk=@menu:eq(0)"); // "First Menu"
	const m2 = page.locator("zk=@menu:eq(1)"); // "2nd menu"
	const m1l = await measure(m1, "offsetLeft");
	const m2l = await measure(m2, "offsetLeft");
	await m1.click();
	await expect(page.locator("zk=@menupopup")).toBeVisible(); // the menu's popup has opened
	await expect(measure(m1, "offsetLeft")).toBe(m1l);
	await expect(m1).not.toHaveCSS("position", "fixed");
	await expect(measure(m2, "offsetLeft")).toBe(m2l);
	await expect(m2).not.toHaveCSS("position", "fixed");
});
