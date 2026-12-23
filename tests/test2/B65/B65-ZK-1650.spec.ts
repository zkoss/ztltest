import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1650Test.scala.
test("B65-ZK-1650", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
	1. Should see no extra space above green Textbox.
	2. Click 'show/hide' button, should see space between two Textboxes.
	3. Click 'show/hide' button again, should see no extra space above green Textbox.
	</label>
			<separator />
			<vlayout style="background-color: orange">
				<textbox id="v1" visible="false" value="Text" style="background-color: cyan" />
				<label visible="false" />
				<grid visible="false" />
				<label visible="false" />
				<grid visible="false" />
				<label visible="false" />
				<grid visible="false" />
				<textbox value="Text" style="background-color: green" />
			</vlayout>
			<button label="show/hide" onClick='v1.setVisible(!v1.isVisible())' />
		</zk>`,
	);
	const vlayout = page.locator("zk=.z-vlayout");
	// the Vlayout's cell holding the green Textbox
	const textbox0 = page.locator("zk=.z-textbox[style*=green]").locator("xpath=..");
	await expectEqual(
		measure(vlayout, "height"),
		measure(textbox0, "height"),
		"Should see no extra space above green Textbox.",
	);

	await page.locator("zk=.z-button:contains(show/hide)").click();

	// the Vlayout's cell holding the cyan Textbox
	const textbox1 = page.locator("zk=.z-textbox[style*=cyan]").locator("xpath=..");
	await expect
		.poll(
			async () =>
				(await measure(vlayout, "height")) >
				(await measure(textbox0, "height")) + (await measure(textbox1, "height")),
			{ message: "should see space between two Textboxes." },
		)
		.toBe(true);

	await page.locator("zk=.z-button:contains(show/hide)").click();

	await expectEqual(
		measure(vlayout, "height"),
		measure(textbox0, "height"),
		"should see no extra space above green Textbox",
	);
});
