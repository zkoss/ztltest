import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2094363Test.scala.
test("B35-2094363", async ({ page }) => {
	await runZTL(
		`<zk>
			<html>
				<![CDATA[
					IE,
					<br/>
					Keep on click "Help" button, make sure that the menupopup won't grow or it
					is wrong.
				]]>
			</html>
			<window title="Menu Demo" border="normal">
				<menubar id="menubar">
					<menu label="Help">
						<menupopup>
							<menuitem label="Index" onClick="alert(self.label)"/>
							<menu label="About">
								<menupopup>
									<menuitem label="About ZK" onClick="alert(self.label)"/>
									<menuitem label="About Potix" onClick="alert(self.label)"/>
								</menupopup>
							</menu>
						</menupopup>
					</menu>
				</menubar>
			</window>
		</zk>`,
	);
	const menu = page.locator("zk=.z-menu").first(); // "Help"
	const popup = page.locator("zk=.z-menupopup").first(); // the "Help" menu's popup

	// Click on menu button
	await menu.click();

	// Record menu popup size
	const popupSizeBefore = await measure(popup, "width");

	// Click again on menu button to close it
	await menu.click();

	// Click again on menu button to seee the size
	await menu.click();

	// Verify that the size is equal than before
	await expect(measure(popup, "width"), "The size should be equal than before").toBe(popupSizeBefore);
});
