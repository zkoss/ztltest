import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_1807Test.scala.
test("B70-ZK-1807", async ({ page }) => {
	await runZTL(
		`<?page title="Bandbox Style Change" contentType="text/html;charset=UTF-8"?>
		<zk>
			<window title="Bandbox Style Change" border="normal">
				<label>
					Click "test", each component width won't change.
				</label>
				<vbox width="500px">
					<bandbox hflex="1" id="bandbox"/>
					<datebox hflex="min" id="datebox"/>
					<spinner id="spinner"/>
					<combobox width="300px" id="combobox">
						<comboitem label="value"/>
					</combobox>
					<button label="test" onClick="doClick()"/>
					<zscript>
						void doClick() {
							bandbox.setStyle("background-color:yellow;");
							datebox.setStyle("background-color:yellow;");
							spinner.setStyle("background-color:yellow;");
							combobox.setStyle("background-color:yellow;");
						}
					</zscript>
				</vbox>
			</window>
		</zk>`,
	);
	const bandbox = page.locator("zk=.z-bandbox");
	const datebox = page.locator("zk=.z-datebox");
	const spinner = page.locator("zk=.z-spinner");
	const combobox = page.locator("zk=.z-combobox");
	const w1 = await measure(bandbox, "width");
	const w2 = await measure(datebox, "width");
	const w3 = await measure(spinner, "width");
	const w4 = await measure(combobox, "width");
	await page.locator("zk=.z-button").click();
	await expect(combobox).toHaveCSS("background-color", "rgb(255, 255, 0)"); // the click's change has arrived
	await expect(measure(bandbox, "width"), "each component width won't change.").toBe(w1);
	await expect(measure(datebox, "width"), "each component width won't change.").toBe(w2);
	await expect(measure(spinner, "width"), "each component width won't change.").toBe(w3);
	await expect(measure(combobox, "width"), "each component width won't change.").toBe(w4);
});
