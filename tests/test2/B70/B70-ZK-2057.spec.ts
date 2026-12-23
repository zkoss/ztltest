import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2057Test.scala.
test("B70-ZK-2057", async ({ page }) => {
	await runZTL(
		`<?page title="checkbox setChecked" contentType="text/html;charset=UTF-8"?>
		<zk>
			<label multiline="true">
		1. Click 'checked',then the checkbox will be checked;
		2. Click 'unChecked',then the checkbox will be unchecked;
		3  Click 'checked',then the checkbox will be checked;
	</label>
			<window title="checkbox setChecked" border="normal">
				<checkbox id="testBox"></checkbox>
				<button label="checked" id="trueBtn" onClick="checkTrueClick()"/>
				<button label="unChecked" id="fasleBtn" onClick="checkFalseClick()"/>
				<zscript><![CDATA[
					void checkTrueClick() {
						testBox.setChecked(true);
					}
					void checkFalseClick() {
						testBox.setChecked(false);
					}
				]]></zscript>
			</window>
		</zk>`,
	);
	const ckecked = page.locator("zk=.z-button:contains(checked)");
	const unckecked = page.locator("zk=.z-button:contains(unChecked)");
	const cb = page.locator("zk=.z-checkbox").locator("zkn=real"); // its input
	await ckecked.click();
	await expect(cb, "the checkbox will be checked").toBeChecked();

	await unckecked.click();

	await expect(cb, "the checkbox will be unchecked").not.toBeChecked();

	await ckecked.click();
	await expect(cb, "the checkbox will be checked").toBeChecked();
});
