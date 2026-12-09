import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z30/Z30_listbox_0003Test.scala.
test("Z30-listbox-0003", async ({ page }) => {
	await runZTL(
		`<window>
			Test dynamically select the second listitem.
			<listbox rows="3" width="400px">
				<listhead>
					<listheader label="Population"/>
					<listheader label="Percentage"/>
					<listheader label="Description"/>
				</listhead>
				<listitem id="li0" value="A">
					<listcell label="A. Graduate"/>
					<listcell label="20%"/>
					<listcell label="More or less"/>
				</listitem>
				<listitem id="li1" value="B">
					<listcell label="B. College"/>
					<listcell label="23%"/>
					<listcell label="More or less"/>
				</listitem>
				<listitem value="C" selected="true">
					<listcell label="C. High School"/>
					<listcell label="40%"/>
					<listcell label="More or less"/>
				</listitem>
				<listitem value="D">
					<listcell label="D. Junior High School"/>
					<listcell label="10%"/>
					<listcell label="More or less"/>
				</listitem>
				<listitem value="E">
					<listcell label="F. Others"/>
					<listcell label="17%"/>
					<listcell label="More or less"/>
				</listitem>
			</listbox>
			<button id="btn1" label="Select 2nd" onClick="li1.selected = true"/>
		</window>`,
	);
	const selectedFirstCell = page.locator("zk=.z-listitem-selected .z-listcell:first");

	await expect(selectedFirstCell).toHaveText("C. High School");

	await page.locator("zk=$btn1").click();

	await expect(selectedFirstCell).toHaveText("B. College");
});
