import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2799334Test.scala.
test("B36-2799334", async ({ page }) => {
	await runZTL(
		`<window title="IE only" border="normal" width="500px">
			<toolbarbutton label="step 1-click here to show pop" popup="popme"/>
			<popup id="popme" width="330px">
				hello
				<textbox id="tb1" value="step 2-click here to focus this popup." width="300px"/>
			</popup>
			<textbox id="tb2" value="step 3-click here, it should select all the words." onFocus="self.select();" width="400px"/>
		</window>`,
	);
	// Click on toolbarbutton
	await page.locator("zk=.z-toolbarbutton-content").click();

	// Click on popup textbox
	await page.locator("zk=$tb1").click();

	// Verify that the popup textbox has focus
	await expect(page.locator("zk=$tb1"), "The second textbox should have focus").not.toHaveCSS("box-shadow", "");

	// Click on step 3 textbox
	await page.locator("zk=$tb2").focus();
	await expect(prop(page.locator("zk=$tb2"), "selectionEnd"), "The text should be selected").toBe(50);
});
