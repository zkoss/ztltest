import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1822727Test.scala.
test("B30-1822727", async ({ page }) => {
	await runZTL(
		`<window title="listbox checkmark demo" border="normal">
			<html><![CDATA[
				The selection of listbox is not correct when use toggle multiple.<br/>
				reproducible step.<br/>
				1.select Henry and Dennis<br/>
				2.click toogle multiple ,<br/>
				3.click toogle multiple again.<br/>
				4.Disselect Henry.<br/>
				5.Click invalidate.<br/>
				<br/>
				Henry should <b>NOT</b> be selected.<br/>
				<br/>
			]]></html>
			<button id="btn1" label="Toggle multiple" onClick="box.multiple = !box.multiple"/>
			<button id="btn2" label="Invalidate" onClick="box.invalidate()"/>
			<separator bar="true"/>
			<listbox id="box" width="460px" multiple="true" checkmark="true">
				<listhead>
					<listheader label="Name"/>
					<listheader label="Gender"/>
					<listheader label="Age"/>
					<listheader label="Description"/>
				</listhead>
				<listitem>
					<listcell label="Mary"/>
					<listcell label="FEMALE"/>
					<listcell label="18"/>
					<listcell label="A young lady."/>
				</listitem>
				<listitem>
					<listcell label="John"/>
					<listcell label="MALE"/>
					<listcell label="20"/>
					<listcell label="A college student."/>
				</listitem>
				<listitem>
					<listcell label="Jane"/>
					<listcell label="FEMALE"/>
					<listcell label="32"/>
					<listcell label="A remarkable artist."/>
				</listitem>
				<listitem id="li1">
					<listcell label="Henry"/>
					<listcell label="MALE"/>
					<listcell label="29"/>
					<listcell label="A graduate."/>
				</listitem>
				<listitem id="li2">
					<listcell label="Dennis"/>
					<listcell label="MALE"/>
					<listcell label="30"/>
					<listcell label="A developer"/>
				</listitem>
			</listbox>
		</window>`,
	);
	const btn1 = page.locator("zk=$btn1");
	const btn2 = page.locator("zk=$btn2");
	const li1 = page.locator("zk=$li1");
	const li2 = page.locator("zk=$li2");
	const cm1 = li1.locator("zkn=cm"); // Henry's checkmark
	await cm1.click();
	await li2.locator("zkn=cm").click(); // Dennis's checkmark
	await btn1.click();
	await waitResponse(); // the checks below must see the reply
	await expect(li1).toContainClass("z-listitem-selected");
	await expect(li2).not.toContainClass("z-listitem-selected");
	await btn1.click();
	await waitResponse(); // its reply redraws the checkmark, which would lose a click made meanwhile
	await cm1.click();
	await expect(li1).not.toContainClass("z-listitem-selected");
	await btn2.click();
	await waitResponse(); // the checks below must see the redrawn listbox
	await expect(li1).not.toContainClass("z-listitem-selected");
	await expect(li2).not.toContainClass("z-listitem-selected");
});
