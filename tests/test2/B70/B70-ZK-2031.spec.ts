import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2031Test.scala.
test("B70-ZK-2031", async ({ page }) => {
	await runZTL(
		`<window border="normal" title="Button's image" width="300px">
			<label multiline="true">
		1. click the checkbox.
		2. The button's image should show up.
	</label>
			<separator/>
			<checkbox id="acceptTermBox" onCheck="setImage()"/>
			<space/>
			<button id="btn" label="Button" />
			<zscript><![CDATA[
				public void setImage(){
					if (acceptTermBox.isChecked()){
						btn.setImage("/img/battery.gif");
					} else {
						btn.setImage("");
					}
				}
			]]></zscript>
		</window>`,
	);
	// Marble draws its own box over the input, and the click lands on that box
	await page.locator("zk=.z-checkbox input").check({ force: true });

	await expect(page.locator("zk=.z-button-image"), "The button's image should show up.").toHaveCount(1);
});
