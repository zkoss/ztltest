import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1324Test.scala.
test("B65-ZK-1324", async ({ page, browserName }) => {
	await runZTL();
	const bndbx = page.locator("zk=.z-bandbox");
	const btn = bndbx.locator("zkn=btn"); // its drop-down button
	const pp = bndbx.locator("zkn=pp"); // its popup
	const inp = bndbx.locator("zkn=real"); // its input
	const ppBtn1 = page.locator("zk=.z-button").first(); // "Button 1", in the popup

	await btn.click();
	await waitResponse(); // the popup's slide leaves no mark when it ends, and a click outside during it is ignored
	await expect(inp, "Bandbox input field should have focus").toBeFocused();

	await ppBtn1.click();
	// Safari (WebKit) doesn't focus a button on click.
	if (browserName !== "webkit") {
		await expect(ppBtn1, "Button1 should have focus").toBeFocused();
	}

	await page.locator("body").click();
	await expect(pp, "Click outside the popup to close the bandbox").toBeHidden();

	await btn.click();
	await expect(pp, "Click on the bandbox button to open the popup again.").toBeVisible();
	await expect(inp, "Bandbox input field should have focus").toBeFocused();
	await expect(ppBtn1, "Button1 should not have focus").not.toBeFocused();
});
