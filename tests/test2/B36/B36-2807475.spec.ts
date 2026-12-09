import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2807475Test.scala.
// Not ignored on iOS: the ignore was for a test-tool problem.
test("B36-2807475", async ({ page }) => {
	await runZTL(
		`<zk>
			When you click the menu popup then click the textbox. the textbox's focus
			event should be triggered in IE.
			---
			<hbox>
				<menubar id="menubar" width="200px">
					<menu>
						<menupopup>
							<menuitem label="Index"/>
						</menupopup>
					</menu>
				</menubar>
				<textbox id="demo1" onFocus='demo2.value+=1'/>
				focus count:<intbox id="demo2" value="1"/>
			</hbox>
		</zk>`,
	);
	const textbox = page.locator("zk=$demo1");
	const focusCount = page.locator("zk=$demo2"); // the Intbox after "focus count:"

	// Click on menu popup
	await page.locator("zk=$menubar").click();

	// Click textbox
	await textbox.click();
	await expect(focusCount).toHaveValue("2"); // the click's change has arrived

	// Verify that the popup textbox has focus
	await expect(textbox, "The textbox should have focus").toBeFocused();

	// Verify that the value is updated
	await expect(focusCount, "The text should be selected").toHaveValue("2");
});
