import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3049Test.scala.
test("B80-ZK-3049", async ({ page }) => {
	await runZTL();
	const cb = page.locator("zk=@combobox");
	await expect(cb).toHaveCount(1);
	await cb.locator("zk=.z-combobox-input").focus();
	const cbBtn = cb.locator("zkn=btn"); // its drop-down button
	const popup = page.locator("zk=.z-combobox-popup");
	await cbBtn.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on the button during it can be lost
	await expect(popup).not.toHaveCSS("display", "none");
	await cbBtn.click({ position: { x: 10, y: 10 } }); // FIXME: Firefox strange workaround for not losing focus
	await expect(popup).toHaveCSS("display", "none");
	await cbBtn.click();
	await expect(popup).not.toHaveCSS("display", "none");
});
