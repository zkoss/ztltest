import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2086352Test.scala.
test("B35-2086352", async ({ page }) => {
	await runZTL(
		`<zk>
			1. Click "doHighlighted" button.
			<separator />
			2. Minimize window.
			<separator />
			3. If the mask still appears, that is wrong.
			<button onClick="win.doHighlighted()" label="doHighlighted" />

			<window id="win" title="Window Component" width="300px" minimizable="true"
				border="normal">
			</window>
		</zk>`,
	);
	const win = page.locator("zk=$win");
	const mask = win.locator("zkn=mask"); // the mask it lays over the page
	await expect(mask).toHaveCount(0);
	await page.locator("zk=@button").click();
	await expect(mask).toHaveCount(1);
	await win.locator("zkn=min").click(); // its minimize button
	await expect(mask).toHaveCount(1);
	await expect(mask).toBeHidden();
});
