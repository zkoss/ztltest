import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2413Test.scala.
test("B70-ZK-2413", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2413.zul

			Purpose:

			Description:

			History:
				Tue, Aug 26, 2014  15:15:00 PM, Created by jerrychen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<zscript><![CDATA[

				public class BigList extends AbstractList {

					private int size;

					public BigList(int sz) {
						if (sz < 0)
							throw new IllegalArgumentException("Negative not allowed: " + sz);
						size = sz;
					}

					public int size() {
						return size;
					}

					public Object get(int j) {
						return Integer.valueOf(j);
					}

				}

				List items = new BigList(1000); //a big list of Integer
			]]></zscript>
			<div>
				1. using keyboard, when input is focusing, press "PageUp" to let page go back. e.g. p.2 => p.1
				<separator/>
				2. using keyboard, when input is focusing, press "PageDown" to let page go next. e.g. p.1 => p.2
				<separator/>
				3. when you press "PageUp", "PageDown" and "Enter", all they will trigger page change.
				<separator/>
				4. if one of them doesn't work well, it's a bug.
			</div>
			<listbox id="listbox" mold="paging" pageSize="10" pagingPosition="both">
				<listitem forEach="\${items}">
					<listcell label="\${each}-1" />
					<listcell label="\${each}-2" />
					<listcell label="\${each}-3" />
					<listcell label="\${each}-4" />
				</listitem>
			</listbox>

			<grid width="300px" mold="paging" pageSize="4">
				<columns>
					<column label="Left"/>
					<column label="Right"/>
				</columns>
				<rows>
					<row>
						<label value="Item 1.1"/><label value="Item 1.2"/>
					</row>
					<row>
						<label value="Item 2.1"/><label value="Item 2.2"/>
					</row>
					<row>
						<label value="Item 3.1"/><label value="Item 3.2"/>
					</row>
					<row>
						<label value="Item 4.1"/><label value="Item 4.2"/>
					</row>
					<row>
						<label value="Item 5.1"/><label value="Item 5.2"/>
					</row>
					<row>
						<label value="Item 6.1"/><label value="Item 6.2"/>
					</row>
					<row>
						<label value="Item 7.1"/><label value="Item 7.2"/>
					</row>
				</rows>
			</grid>
			<tree id="tree" rows="5" mold="paging" pageSize="4">
				<treecols sizable="true">
					<treecol label="Name" />
					<treecol label="Description" />
				</treecols>
				<treechildren>
					<treeitem>
						<treerow>
							<treecell label="Item 1" />
							<treecell label="Item 1 description" />
						</treerow>
					</treeitem>
					<treeitem>
						<treerow>
							<treecell label="Item 2" />
							<treecell label="Item 2 description" />
						</treerow>
						<treechildren>
							<treeitem>
								<treerow>
									<treecell label="Item 2.1" />
								</treerow>
							</treeitem>
							<treeitem>
								<treerow>
									<treecell label="Item 2.2" />
									<treecell
										label="Item 2.2 is something who cares" />
								</treerow>
							</treeitem>
						</treechildren>
					</treeitem>
					<treeitem label="Item 3" />
				</treechildren>
				<treefoot>
					<treefooter label="Count" />
					<treefooter label="Summary" />
				</treefoot>
			</tree>

		</zk>`,
	);
	// each Paging's input: the Listbox's top and bottom, the Grid's, the Tree's
	const inps = page.locator("zk=.z-paging-input");

	// first input
	let inp = inps.nth(0);
	await inp.focus();
	let target = page.locator("zk=@listcell").nth(0).locator("zk=div");
	let value = await prop(target, "innerHTML");

	await inp.press("ArrowUp");
	await inp.press("Enter");
	await expect(target).toHaveText("10-1"); // the Enter's change has arrived
	await expect(inp).toHaveValue("2");
	await expect(prop(target, "innerHTML")).not.toBe(value);
	value = await prop(target, "innerHTML");

	await inp.press("PageUp");
	await expect(target).toHaveText("0-1"); // the PageUp's change has arrived
	await expect(inp).toHaveValue("1");
	await expect(prop(target, "innerHTML")).not.toBe(value);
	value = await prop(target, "innerHTML");

	await inp.press("PageDown");
	await expect(target).toHaveText("10-1"); // the PageDown's change has arrived
	await expect(inp).toHaveValue("2");
	await expect(prop(target, "innerHTML")).not.toBe(value);
	value = await prop(target, "innerHTML");

	// second input
	inp = inps.nth(1);
	await inp.focus();
	target = page.locator("zk=@listcell").nth(0).locator("zk=div");
	value = await prop(target, "innerHTML");

	await inp.press("ArrowDown");
	await inp.press("Enter");
	await expect(inp).toHaveValue("1");
	await expect(prop(target, "innerHTML")).not.toBe(value);
	value = await prop(target, "innerHTML");

	await inp.press("PageDown");
	await expect(target).toHaveText("10-1"); // the PageDown's change has arrived
	await expect(inp).toHaveValue("2");
	await expect(prop(target, "innerHTML")).not.toBe(value);
	value = await prop(target, "innerHTML");

	await inp.press("PageUp");
	await expect(target).toHaveText("0-1"); // the PageUp's change has arrived
	await expect(inp).toHaveValue("1");
	await expect(prop(target, "innerHTML")).not.toBe(value);
	value = await prop(target, "innerHTML");

	// third input
	inp = inps.nth(2);
	await inp.focus();
	target = page.locator("zk=@row .z-label").first();
	value = await prop(target, "innerHTML");

	await inp.press("ArrowUp");
	await inp.press("Enter");
	await expect(target).toHaveText("Item 5.1"); // the Enter's change has arrived
	await expect(inp).toHaveValue("2");
	await expect(prop(target, "innerHTML")).not.toBe(value);
	value = await prop(target, "innerHTML");

	await inp.press("PageUp");
	await expect(target).toHaveText("Item 1.1"); // the PageUp's change has arrived
	await expect(inp).toHaveValue("1");
	await expect(prop(target, "innerHTML")).not.toBe(value);
	value = await prop(target, "innerHTML");

	await inp.press("PageDown");
	await expect(target).toHaveText("Item 5.1"); // the PageDown's change has arrived
	await expect(inp).toHaveValue("2");
	await expect(prop(target, "innerHTML")).not.toBe(value);
	value = await prop(target, "innerHTML");

	// fourth input
	inp = inps.nth(3);
	await inp.focus();
	target = page.locator("zk=.z-treecell-text").first();
	value = await prop(target, "innerHTML");

	await inp.press("ArrowUp");
	await inp.press("Enter");
	await expect(target).toHaveText("Item 3"); // the Enter's change has arrived
	await expect(inp).toHaveValue("2");
	await expect(prop(target, "innerHTML")).not.toBe(value);
	value = await prop(target, "innerHTML");

	await inp.press("PageUp");
	await expect(target).toHaveText("Item 1"); // the PageUp's change has arrived
	await expect(inp).toHaveValue("1");
	await expect(prop(target, "innerHTML")).not.toBe(value);
	value = await prop(target, "innerHTML");

	await inp.press("PageDown");
	await expect(target).toHaveText("Item 3"); // the PageDown's change has arrived
	await expect(inp).toHaveValue("2");
	await expect(prop(target, "innerHTML")).not.toBe(value);
});
