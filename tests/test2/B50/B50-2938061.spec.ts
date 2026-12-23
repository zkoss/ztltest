import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2938061Test.scala.
test("B50-2938061", async ({ page }) => {
	await runZTL(
		`<zk>
			Please select a comboitem, then the background of the combobox should be changed.
			<combobox id="c" onSelect="setColor()" style="background: violet;">
				<comboitem label="Comboitem 1" />
				<comboitem label="Comboitem 2" />
				<comboitem label="Comboitem 3" />
			</combobox>
			<zscript>
				<![CDATA[
					void setColor() {
						if (c.getSelectedIndex() == 1) c.setStyle("background: blue;");
						else if (c.getSelectedIndex() == 2) c.setStyle("background: red;");
						else c.setStyle("background: green;");
					}
				]]>
			</zscript>
		</zk>`,
	);
	const c = page.locator("zk=$c");
	const btn = c.locator("zkn=btn"); // its drop-down button
	await btn.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await page.locator("zk=.z-comboitem:eq(0)").click(); // "Comboitem 1"
	await expect(c).toHaveCSS("background-color", "rgb(0, 128, 0)"); // green
	await btn.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await page.locator("zk=.z-comboitem:eq(1)").click(); // "Comboitem 2"
	await expect(c).toHaveCSS("background-color", "rgb(0, 0, 255)"); // blue
	await btn.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await page.locator("zk=.z-comboitem:eq(2)").click(); // "Comboitem 3"
	await expect(c).toHaveCSS("background-color", "rgb(255, 0, 0)"); // red
});
