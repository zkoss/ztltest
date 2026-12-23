import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2075728Test.scala.
test("B35-2075728", async ({ page }) => {
	await runZTL(
		`<window title="Test PortalLayout" border="normal">
			<groupbox open="false"><caption label="instructions(click to open)"/><html><![CDATA[
				Test Protal base Functionativity <br/>
				1.After initl, there should have 4 column, column 1 and 3 is empty <br/>
				2.Click button, then element in column 2, 4 should mvoe to column 1, 2 <br/>
				3.You should able to darg any panel to column 3,4 still. <br/>
			]]></html></groupbox>
			<zscript><![CDATA[//@IMPORT
				]]>
				<![CDATA[//@DECLARATION
				]]>
				<![CDATA[
				]]></zscript>
			<button id="btn" label="move" onClick="p1.parent=c1;p2.parent=c1;p3.parent=c2;p4.parent=c2"/>
			<portallayout>
				<portalchildren width="25%" id="c1">
				</portalchildren>
				<portalchildren width="25%" id="c2">
					<panel height="70px" title="Bandbox" id="p1">
						<panelchildren id="pc1">
							AA
						</panelchildren>
					</panel>
					<panel height="200px" title="Combobox" id="p2">
						<panelchildren id="pc2">
							BB
						</panelchildren>
					</panel>
				</portalchildren>
				<portalchildren width="25%" id="c3">
				</portalchildren>
				<portalchildren width="25%" id="c4">
					<panel height="70px" title="Bandbox" id="p3">
						<panelchildren id="pc3">
							CC
						</panelchildren>
					</panel>
					<panel height="200px" title="Combobox" id="p4">
						<panelchildren id="pc4">
							DD
						</panelchildren>
					</panel>
				</portalchildren>
			</portallayout>
		</window>`,
	);

	// Portal Columns
	const c1 = page.locator("zk=$c1");
	const c2 = page.locator("zk=$c2");
	const c3 = page.locator("zk=$c3");
	const c4 = page.locator("zk=$c4");

	// 1-check if there are 4 columns
	await expect(c1).toHaveCount(1);
	await expect(c2).toHaveCount(1);
	await expect(c3).toHaveCount(1);
	await expect(c4).toHaveCount(1);

	// check childrens, column 1 and 3 empty
	await expect(nChildren(c1)).toBe(0);
	await expect(nChildren(c2)).toBeGreaterThan(0);
	await expect(nChildren(c3)).toBe(0);
	await expect(nChildren(c4)).toBeGreaterThan(0);

	// click button "move" to move items
	await page.locator("zk=@button").click();

	// 2-check move
	// Panel 1 & 2 move from col2 to col1
	await expect(nChildren(c1)).toBeGreaterThan(0);
	await expect(attr(firstChild(c1), "id")).toBe("p1");
	await expect(attr(lastChild(c1), "id")).toBe("p2");

	// Panel 3 & 4 move from col4 to col2
	await expect(nChildren(c2)).toBeGreaterThan(0);
	await expect(attr(firstChild(c2), "id")).toBe("p3");
	await expect(attr(lastChild(c2), "id")).toBe("p4");

	// Check Col3 & Col4 are empty
	await expect(nChildren(c3)).toBe(0);
	await expect(nChildren(c4)).toBe(0);

	// 3-drag & drop
	const l = await measure(c3, "offsetLeft");
	await dragdropTo(
		page.locator("zk=.z-panel-header-move:eq(0)"), // p1's header, the first in column 1
		{ x: await measure(c1, "offsetLeft"), y: 10 },
		{ x: l, y: 10 },
	);

	// Verify panel1 is in c3
	await expect(nChildren(c1)).toBe(1);
	await expect(attr(firstChild(c1), "id")).toBe("p2");
	await expect(nChildren(c3)).toBe(1);
	await expect(attr(firstChild(c3), "id")).toBe("p1");
});
