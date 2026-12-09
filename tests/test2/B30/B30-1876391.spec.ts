import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1876391Test.scala.
test("B30-1876391", async ({ page }) => {
	await runZTL(
		`<window>
			Click the test button and you shall see "OK" being appended.
			<button id="ok" label="test">
				<attribute name="onClick"><![CDATA[
					cb.setText("BB");
					Comboitem ci = cb.getSelectedItem();
					new Label(ci != null && "BB".equals(ci.label) ? "OK": "Failed "+ci)
						.setParent(self.parent);
				]]></attribute>
			</button>
			<combobox id="cb">
				<comboitem label="AA"/>
				<comboitem label="BB"/>
				<comboitem label="CC"/>
			</combobox>
		</window>`,
	);
	await page.locator("zk=$cb").locator("zkn=btn").click(); // its drop-down button
	await page.locator("zk=$ok").click();
	await expect(page.locator("zk=.z-combobox").locator("zkn=real")).toHaveValue("BB"); // its input
	await expect(page.locator("zk=.z-label:eq(1)")).toHaveText("OK"); // the label the click appends
});
