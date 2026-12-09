import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2660443Test.scala.
test("B36-2660443", async ({ page }) => {
	await runZTL(
		`<zk>
			<toolbarbutton id="tb" popup="popup" label="Click Me without error, that is correct!(IE only)"/>
			<menupopup id="popup">
			</menupopup>
		</zk>`,
	);
	await page.locator("zk=$tb").click();
	await expect(page.locator("zk=$popup")).toBeVisible(); // the popup has opened
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
