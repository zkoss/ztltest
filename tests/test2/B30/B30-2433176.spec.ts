import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2433176Test.scala.
test("B30-2433176", async ({ page }) => {
	await runZTL(
		`<window id="window">
			Please click the "Bind" button, and then check a radio box, you should see a dialog as its label
			<radiogroup id="rb" onCheck='alert(self.selectedItem.label);'/>
			<button id="save" label="Bind" width="70px" >
				<attribute name="onClick"><![CDATA[
					Vbox vb = new Vbox();
					for (int i =0; i < 5; i++) {
						new Radio("Radio " + i).setParent(vb);
					}
					vb.setParent(rb);
				]]></attribute>
			</button>
		</window>`,
	);
	await page.locator("zk=$save").click();
	for (let i = 0; i < 5; i++) {
		await page.locator(`zk=.z-radio input:eq(${i})`).click();
		await expect(page.locator("zk=.z-messagebox > span.z-label:eq(0)")).toHaveText(`Radio ${i}`);
		await page.locator("zk=@button.z-button:eq(1)").click(); // the alert's OK button
	}
});
