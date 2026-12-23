import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1985081Test.scala.
test("B30-1985081", async ({ page }) => {
	await runZTL(
		`<window title="select bug" border="normal">
			Press the button, then the "Select Me!!!" label will be selected.
			<vbox>
				<hbox id="hbox">
					<label id="lb" value="Select Me!!!"/>
				</hbox>
				<button label="press" onClick="onClick()"/>
			</vbox>
			<zscript>
				<![CDATA[
					import org.zkoss.zul.Textbox;
					public void onClick(){
						Textbox tb = new Textbox();
						tb.setValue(lb.getValue());
						tb.setParent(hbox);
						lb.setVisible(false);
						tb.focus();
						tb.select();
					}
				]]>
			</zscript>
		</window>`,
	);
	const lb = page.locator("zk=$lb");

	// Verify that the label is visible
	await expect(lb, "The label Select Me!!! must be visible").toBeVisible();

	// Click the button
	await page.locator("zk=.z-button").click();

	// Verify that the label is invisible
	await expect(lb, "The label should be invisible").toBeHidden();

	// Verify that the textbox is visible
	await expect(page.locator("zk=.z-textbox"), "The textbox Select Me!!! must be visible").toBeVisible();
});
