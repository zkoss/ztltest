import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2227929Test.scala.
test("B30-2227929", async ({ page }) => {
	await runZTL(
		`<window border="normal">
			Click
			<button label="Create">
				<attribute name="onClick"><![CDATA[
					newc = execution.createComponents("/test2/B30-2227929_inc.zul", null);
				]]></attribute>
			</button>
			and you shall see nothing happen.
			Then click<button label="Attach" onClick="newc[0].setParent(self.parent)"/>
			and you shall see a group of components are appended
		</window>`,
	);
	const buttons = page.locator("zk=@button"); // "Create", "Attach"
	// in the outer window's content area
	const created = page
		.locator("zk=.z-window-embedded")
		.first()
		.locator("zkn=cave")
		.locator("zk=:contains(Created Dynamically)");
	const textbox = page.locator("zk=@textbox");

	// Click on first button
	await buttons.nth(0).click();
	await waitResponse(); // the checks below must see the reply
	// Verify that the components aren't visible
	await expect(created, 'The window with header "Created Dynamically" should not be visible').toHaveCount(0);
	// Verify that the textbox value isn't as expected later
	await expect(textbox.and(page.locator('[value="2227929"]'))).toHaveCount(0);
	// Click on "Attach" button
	await buttons.nth(1).click();
	// Verify that the components are visible
	await expect(created.first(), 'The window with header "Created Dynamically" should be visible').toBeAttached();
	// Verify that the textbox value is as expected
	await expect(textbox).toHaveAttribute("value", "2227929");
});
