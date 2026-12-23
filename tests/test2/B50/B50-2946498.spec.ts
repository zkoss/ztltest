import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2946498Test.scala.
test("B50-2946498", async ({ page }) => {
	await runZTL(
		`<window title="My First Window" border="normal" width="400px"
			mode="highlighted" closable="true">
			<zscript>
				public void errorAll() {
					List wves = new ArrayList();
					wves.add(new WrongValueException(txb1, "error txb1"));
					wves.add(new WrongValueException(ltb, "error on ltb"));
					wves.add(new WrongValueException(txb2, "error txb2"));
					throw new WrongValuesException(wves.toArray(new WrongValueException[1]));
				}
			</zscript>
			<separator spacing="40px" />
			<vbox>
				<textbox id="txb1" />
				<listbox id="ltb" mold="select" />
				<textbox id="txb2" />
			</vbox>
			<separator/>
			<button id="x" label="Click me first, and than close the window via (X icon)" onClick="errorAll()"/>
			You should see all of the popup windows with errors are closed.
		</window>`,
	);
	const errorboxes = page.locator("zk=.z-errorbox");
	await page.locator("zk=$x").click();
	await expect(errorboxes).toHaveCount(3);
	await page.locator("zk=@window.z-window-highlighted").locator("zkn=close").click(); // its close button
	await expect(errorboxes).toHaveCount(0);
});
