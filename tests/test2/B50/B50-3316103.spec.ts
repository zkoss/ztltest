import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3316103Test.scala.
test("B50-3316103", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				This test case requires to specify the following in zk.xml:
				<![CDATA[
					<listener>
						<listener-class>org.zkoss.zkmax.au.InaccessibleWidgetBlockService$DesktopInit</listener-class>
					</listener>
				]]>
			</div>
			<div>
				1. Select an item from the Combobox. You should see text appearing on the right. Otherwise it is a bug.
			</div>
			<div>
				2. Pick a date in the Datebox. You should see text appearing on the right. Otherwise it is a bug.
			</div>
			<hlayout>
				<combobox id="cbx" readonly="true" onChange="label2.setValue(self.getRawText())">
					<comboitem label="1" />
					<comboitem label="2" />
					<comboitem label="3" />
				</combobox>
				<label id="label2" />
			</hlayout>
			<hlayout>
				<datebox id="dbx" readonly="true" onChange="label3.setValue(self.getRawText())" />
				<label id="label3" />
			</hlayout>
		</zk>`,
	);
	const cbx = page.locator("zk=$cbx");
	const dbx = page.locator("zk=$dbx");
	const label2 = page.locator("zk=$label2");
	const label3 = page.locator("zk=$label3");
	const cbxInp = cbx.locator("zkn=real"); // its input
	const cbxPp = cbx.locator("zkn=pp"); // its popup
	const dbxInp = dbx.locator("zkn=real"); // its input
	const dbxPp = dbx.locator("zkn=pp"); // its popup
	await cbx.locator("zkn=btn").click(); // its drop-down button
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await cbxPp.locator("zk=.z-comboitem").nth(1).click();
	await expectEqual(
		prop(cbxInp, "value"),
		prop(label2, "innerHTML"),
		"the value of combobox should equal to the label text next to it",
	);
	await dbx.locator("zkn=btn").click(); // its drop-down button
	await dbxPp.locator("zk=.z-calendar-weekday").nth(10).click(); // a weekday in the calendar's second week
	await expectEqual(
		prop(dbxInp, "value"),
		prop(label3, "innerHTML"),
		"the value of datebox should equal to the label text next to it",
	);
});
