import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2848692Test.scala.
test("B36-2848692", async ({ page }) => {
	await runZTL(
		`<zk>
			0: Use IE
			<separator/>
			1.Please select the first item from the combobox, and then click the OK button.
			<separator/>
			2.You should see the result is "CMB selected = 0"
			<combobox id="cmb">
				<comboitem label='Valor1  "'/>
			</combobox>
			<button id="ok" label="OK" onClick='alert("CMB selected = "
				+ cmb.getSelectedIndex())'/>
		</zk>`,
	);
	await page.locator("zk=.z-combobox").locator("zkn=btn").click(); // its drop-down button
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await page.locator("zk=.z-comboitem:eq(0)").click();
	await page.locator("zk=@button").click();
	const alert = page.locator('zk=@window[title="ZK Test"]'); // ZK's alert
	await expect(alert.locator("zk=@label")).toHaveText("CMB selected = 0");
});
