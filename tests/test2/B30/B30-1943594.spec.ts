import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1943594Test.scala.
test("B30-1943594", async ({ page }) => {
	await runZTL(
		`<window border="none" width="100%" xmlns="http://www.zkoss.org/2005/zul">
			<html><![CDATA[
				<ul>
					<li>
						Click dropdown and select an item. A exception dialog shall show up.
						Click OK to close the  dialog. Then, the dialog shall <b>NOT</b> re-appear again.</li>
					<li>Click combobox's dropdown button, then click other place of this page.
						A exception dialog shall show up.Click OK to close the dialog. Then, the dialog shall <b>not</b>
						re-appear again.</li>
				</ul>
			]]></html>
			<a label=" "/>
			<zscript><![CDATA[
				public class MyCombo extends Combobox implements EventListener{
					public MyCombo () {
						addEventListener("onBlur", this);
					}
					public void onEvent(Event event) throws Exception {
						if ("onBlur".equals(event.getName())) {
							throw new java.io.NotSerializableException();
						}
					}
				}
				public class MyDate extends Datebox implements EventListener{
					public MyDate () {
						addEventListener("onBlur", this);
					}
					public void onEvent(Event event) throws Exception {
						if ("onBlur".equals(event.getName())) {
							throw new java.io.NotSerializableException();
						}
					}
				}
			]]></zscript>
			<combobox autodrop="true" use="MyCombo">
				<comboitem label="Value 1"/>
				<comboitem label="Value 2"/>
				<comboitem label="Value 3"/>
				<comboitem label="Value 4"/>
				<comboitem label="Value 5"/>
			</combobox>
			<label id="a" value="test"/>
			<datebox use="MyDate"/>
		</window>`,
	);
	const okButton = page.locator("zk=@button"); // the error dialog's OK button
	// test combobox
	await page.locator("zk=.z-combobox").locator("zkn=btn").click(); // its drop-down button
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await page.locator("zk=@comboitem:eq(0)").click();
	// wait for a mask disappear
	await waitResponse(); // the slide-up leaves no mark when it ends, and a click elsewhere during it can be lost
	await page.locator("zk=$a").click();
	await expect(page.locator("zk=.z-messagebox")).toHaveCount(1);
	await okButton.click({ position: { x: 2, y: 2 } });
	await expect(page.locator("zk=.z-messagebox")).toHaveCount(0);

	// test datebox
	await page.locator("zk=.z-datebox").locator("zkn=btn").click(); // its drop-down button
	await page.locator("zk=$a").click();
	await expect(page.locator("zk=.z-messagebox")).toHaveCount(1);
	await okButton.click();
	await expect(page.locator("zk=.z-messagebox")).toHaveCount(0);
});
