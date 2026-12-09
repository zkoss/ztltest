import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1991859Test.scala.
test("B30-1991859", async ({ page }) => {
	await runZTL(
		`<window id="test" title="test" border="normal" height="100%">
			Please click the button, and then you should only see one alert message.
			<listbox width="400px">
				<listhead>
					<listheader label="1"/>
					<listheader label="2"/>
				</listhead>
				<listitem>
					<listcell span="2" onClick='alert("you cannot see this one!")'>
						<button label="Click" onClick='alert("only this one!");'/>
					</listcell>
				</listitem>
			</listbox>
		</window>`,
	);
	const messagebox = page.locator("zk=.z-messagebox-window");

	// Click on the button
	await page.locator("zk=.z-button").click();

	// Verify that the alert is visible
	await expect(messagebox, "The Messagebox must be visible").toBeAttached();

	// Verify that the alert that is visible is the correct one
	await expect(prop(messagebox, "innerHTML"), "The alert visible is not the correct").toContain("only this one!");
	await expect(prop(messagebox, "innerHTML"), "The alert visible is the wrong one").not.toContain(
		"you cannot see this one!",
	);
});
