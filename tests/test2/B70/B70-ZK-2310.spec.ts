import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2310Test.scala.
test("B70-ZK-2310", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2310.zul

			Purpose:

			Description:

			History:
				Wed, May 28, 2014  3:47:24 PM, Created by jumperchen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			Please maximize anyone of the panels, and then click the "add Panel" button, it should not cause any JS error.
			<button id="addPanel" label="add Panel">
				<attribute name="onClick">
					Panel p = new Panel();
					p.setParent(pc);
				</attribute>
			</button>
			<portallayout maximizedMode="whole">
				<portalchildren id="pc" style="padding: 5px" width="40%">
					<panel id="p1" height="200px" title="Google Tools" border="normal" collapsible="true" closable="true" maximizable="true" style="margin-bottom:10px">
						<panelchildren>
							<iframe width="100%" height="100%" src="http://3.gmodules.com/ig/ifr?url=http://www.google.com/ig/modules/toolspromo.xml&amp;nocache=0&amp;lang=en&amp;country=us&amp;.lang=en&amp;.country=us&amp;synd=ig&amp;mid=3&amp;ifpctok=5090480830848781425&amp;parent=http://www.google.com&amp;extern_js=/extern_js/f/CgJlbhICdXMrMAs4ACwrMBA4ACwrMBI4ACwrMBM4ACw/zYieI_ujwr4.js"/>
						</panelchildren>
					</panel>
					<panel id="p2" height="300px" title="LabPixies Clock" border="normal" collapsible="true" closable="true" maximizable="true" style="margin-bottom:10px">
						<panelchildren>
							<iframe width="100%" height="100%" src="http://ig.gmodules.com/gadgets/ifr?url=http://www.labpixies.com/campaigns/clock/mini_clock.xml&amp;nocache=0&amp;up_skin_id=&amp;upt_skin_id=hidden&amp;lang=en&amp;country=us&amp;.lang=en&amp;.country=us&amp;synd=ig&amp;mid=34&amp;ifpctok=-3234052241260630457&amp;parent=http://www.google.com&amp;extern_js=/extern_js/f/CgJlbhICdXMrMBI4ACwrMBM4ACw/v3vgcgA0x8g.js"/>
						</panelchildren>
					</panel>
				</portalchildren>

				<portalchildren style="padding: 5px" width="50%">
					<panel id="p3" height="400px" title="Trio" border="normal" collapsible="true" closable="true" maximizable="true" style="margin-bottom:10px">
						<panelchildren>
							<iframe width="100%" height="100%" src="http://ig.gmodules.com/gadgets/ifr?url=http://www.labpixies.com/campaigns/trio/trio.xml&amp;nocache=0&amp;lang=en&amp;country=us&amp;.lang=en&amp;.country=us&amp;synd=ig&amp;mid=35&amp;ifpctok=7430207052966295609&amp;parent=http://www.google.com&amp;extern_js=/extern_js/f/CgJlbhICdXMrMBI4ACwrMBM4ACw/v3vgcgA0x8g.js"/>
						</panelchildren>
					</panel>
				</portalchildren>
			</portallayout>
		</zk>`,
	);
	const btn = page.locator("zk=$addPanel");

	const p1 = page.locator("zk=$p1");
	const p2 = page.locator("zk=$p2");
	const p3 = page.locator("zk=$p3");

	const p1Full = p1.locator("zk=.z-panel-maximize"); // its maximize button
	const p2Full = p2.locator("zk=.z-panel-maximize"); // its maximize button
	const p3Full = p3.locator("zk=.z-panel-maximize"); // its maximize button
	const panels = page.locator("zk=@panel");

	await p1Full.click();
	await btn.click();
	await expect(panels).toHaveCount(4); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
	const p1Small = p1.locator("zk=.z-panel-maximized"); // its restore button
	await p1Small.click();

	await p2Full.click();
	await btn.click();
	await expect(panels).toHaveCount(5); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
	const p2Small = p2.locator("zk=.z-panel-maximized"); // its restore button
	await p2Small.click();

	await p3Full.click();
	await btn.click();
	await expect(panels).toHaveCount(6); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
