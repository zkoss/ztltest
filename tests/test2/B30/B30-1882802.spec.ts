import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1882802Test.scala.
test("B30-1882802", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			click enable/disable and make sure every one is disable/enabled
			<vbox>
				<button label="enable/disable"
					onClick="a1.disabled= !a1.disabled;a2.disabled= !a2.disabled;a3.disabled= !a3.disabled;a4.disabled= !a4.disabled;a5.disabled= !a5.disabled;a6.disabled= !a6.disabled;a7.disabled= !a7.disabled;" />
				<textbox id="a1" rows="5" cols="40">
					<attribute name="value">text line1... text line2...</attribute>
				</textbox>
				<datebox id="a2" />
				<combobox id="a3">
					<comboitem label="item1" value="item1value" />
					<comboitem label="item1" value="item1value" />
				</combobox>
				<textbox id="a4" />
				<intbox id="a5" />
				<radiogroup>
					<radio id="a6" label="Apple" />
				</radiogroup>
				<checkbox id="a7" label="Apple" />
			</vbox>
		</zk>`,
	);
	const disabled = page.locator("zk=:disabled");
	await expect(disabled).toHaveCount(0);
	await page.locator("zk=@button").click();
	await expect(disabled).toHaveCount(7);
});
