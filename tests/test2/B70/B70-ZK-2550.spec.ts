import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2550Test.scala.
test("B70-ZK-2550", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2550.zul

			Purpose:

			Description:

			History:
				Tue, Jan 27, 2015 12:34:18 PM, Created by hanhsu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<window border="normal" title="hello" >
				<vbox>
					<label value="1. Scroll to the far right in the listbox"/>
					<label value="2. Click the button to fire CONTENTS_CHANGED for first item in model"/>
					<label value="3. The horisontal scroll should not be reset to its leftmost position"/>
					Listbox
					<listbox id="lb" mold="paging" width="300px" height="120px" >
						<listhead>
							<listheader label="col2" width="400px"/>
						</listhead>
					</listbox>
					Grid
					<grid id="gd" mold="paging" width="300px" height="120px" >
						<columns >
							<column label="col2" width="400px"/>
						</columns >
					</grid>
					<button id="btn" label="Click to fire CONTENTS_CHANGED for first item in model." onClick="changeModel()"/>
					<zscript><![CDATA[
						ListModelList model = new ListModelList();
						model.add("a");
						model.add("b");
						model.add("a");
						model.add("b");
						model.add("a");
						model.add("b");
						model.add("a");
						model.add("b");
						model.add("a");
						model.add("b");

						lb.setModel(model);
						gd.setModel(model);
						public void changeModel() {
							model.set(0, "replaced");
							//		model.add("added");
						}
					]]></zscript>
				</vbox>
			</window>
		</zk>`,
	);
	const listbox = page.locator("zk=@listbox");
	const grid = page.locator("zk=@grid");
	const listboxBody = listbox.locator("zkn=body"); // its scrolling area
	const gridBody = grid.locator("zkn=body"); // its scrolling area

	await horScroll(listbox, 100);
	const list_before = await measure(listboxBody, "scrollTop");
	await horScroll(grid, 100);
	const grid_before = await measure(gridBody, "scrollTop");
	await page.locator("zk=@button").click();
	await expect(measure(listboxBody, "scrollTop")).toBe(list_before);
	await expect(measure(gridBody, "scrollTop")).toBe(grid_before);
});
