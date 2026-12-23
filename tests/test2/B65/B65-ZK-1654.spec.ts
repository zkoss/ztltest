import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1654Test.scala.
test("B65-ZK-1654", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
		1. Click on color input and try to enter character 'A' or 'a', should see 'A' or 'a' showed.
		2. Change to colorpicker and try again.
	</label>
			<colorbox width="30px" height="25px" />
		</zk>`,
	);
	const colorbox = page.locator("zk=.z-colorbox");
	await colorbox.click();
	const colorpaletteInp = page.locator("zk=.z-colorpalette").locator("zkn=hex-inp"); // its hex input
	await colorpaletteInp.fill("A");
	await blurField(colorpaletteInp);
	await expect(colorpaletteInp, "should see 'A' or 'a' showed").toHaveValue("A");

	await colorbox.locator("zkn=picker-btn").click(); // its colorpicker button
	await waitResponse(); // the opened picker moves the focus on a timer, which would take keys typed meanwhile

	const colorpickerInp = page.locator("zk=.z-colorpicker").locator("zkn=hex-inp"); // its hex input
	// press() on a field without focus puts the caret at its start, where End leaves it in Firefox and WebKit on macOS
	await colorpickerInp.focus();
	await colorpickerInp.press("End");
	for (let i = 0; i < 7; i++) await colorpickerInp.press("Backspace");
	await colorpickerInp.pressSequentially("A");
	await expect(colorpickerInp, "should see 'A' or 'a' showed").toHaveValue("A");
});
