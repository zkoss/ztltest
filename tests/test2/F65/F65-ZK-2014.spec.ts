import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F65/F65_ZK_2014Test.scala.
test("F65-ZK-2014", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
	1. Click checkbox on Listheader.
	2. Should see button label changed accordingly.
	</label>
			<zscript><![CDATA[
				import org.zkoss.zktest.test2.grid.FakeListModel;
				FakeListModel model = new FakeListModel(200);
				model.setMultiple(true);
			]]></zscript>
			<listbox checkmark="true" multiple="true" width="350px" model="\${model}" mold="paging" pageSize="5">
				<custom-attributes org.zkoss.zul.listbox.rod="false"/>
				<attribute name="onCheckSelectAll"><![CDATA[
					if (event.isChecked()) {
						btn.setLabel("Select All Checked");
					} else {
						btn.setLabel("Select All Un-Checked");
					}
				]]></attribute>
				<listhead>
					<listheader id="hd" label="col" />
				</listhead>
			</listbox>
			<button id="btn" label="button" />
		</zk>`,
	);
	await page.locator("zk=.z-listheader").locator("zkn=cm").click(); // its select-all checkbox

	await expect(page.locator("zk=.z-button"), "Should see button label changed accordingly.").toHaveText(
		"Select All Checked",
	);
});
