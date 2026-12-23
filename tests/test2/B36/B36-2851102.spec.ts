import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2851102Test.scala.
test("B36-2851102", async ({ page }) => {
	await runZTL();
	// Click 'Click Me' button
	const btn = page.locator("zk=@toolbarbutton");
	await btn.click();

	// Click textbox
	const txt = page.locator("zk=@textbox");
	await txt.click();

	// Click other place
	// A click outside the popup window would close it, so the field is left by blur.
	await blurField(txt);

	// Click close
	await page.locator("zk=.z-errorbox").locator("zkn=cls").click({ position: { x: 2, y: 2 } }); // its close button
	await waitResponse(); // the check below must see the reply

	// Window not closed
	await expect(page.locator("zk=$win1")).toBeVisible();
});
