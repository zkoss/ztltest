import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2075722Test.scala.
test("B35-2075722", async ({ page }) => {
	await runZTL(
		`<window title="Grid with Group feature" border="normal">
			<html><![CDATA[
				Test Drag-Drop on each panel(The following steps should be true.)<br/>
				1.Click the first button, and test the drag-drop on each panel (Please hover mouse over the title of the panel)<br/>
				2.Click the second button, and test the drag-drop on each panel (Please hover mouse over the title of the panel)<br/>
				3.Click the third button, and test the drag-drop on each panel (Please hover mouse over the title of the panel)<br/>
			]]></html>
			<zscript>
				<![CDATA[//@IMPORT
				import org.zkoss.zkmax.zul.*;
				]]>
				<![CDATA[//@DECLARATION
				Portalchildren pc1;
				Portalchildren pc2;
				List panels = new ArrayList();
				void addPortalChidren(){
					pc1 = new Portalchildren();
					pc2 = new Portalchildren();
					pc1.setWidth("60%");
					pc2.setWidth("40%");
					pc1.setParent(pl);
					pc2.setParent(pl);
				}

				void addPaneltoprotal(Portalchildren pc){
					newPanel(pc);
					newPanel(pc);
					newPanel(pc);
				}

				void include(Component parent,String name){
				}

				int count=1;
				Panelchildren newPanel(Component parent){
					Panel panel = new Panel();
					panel.setTitle("panel"+count++);
					panel.setHeight("50px");
					Panelchildren pc = new Panelchildren();
					pc.setParent(panel);
					panel.setParent(parent);
					panels.add(panel);
					return pc;
				}
				void moveLastPanel(){
					if(panels.size()>0){
						Panel panel = (Panel)panels.get(panels.size()-1);
						if(panel.getParent()==pc1){
							panel.setParent(pc2);
						}else{
							panel.setParent(pc1);
						}
					}
				}

				void removeLastPanel(){
					if(panels.size()>0){
						panels.get(panels.size()-1).detach();
						panels.remove(panels.size()-1);
					}
				}
				]]>
				<![CDATA[

				]]>
			</zscript>
			<div>
				<button label="1.Add Panels" onClick="addPaneltoprotal(pc1)"/>
				<button label="2.Add Panels" onClick="addPaneltoprotal(pc2)"/>
				<button label="3.move Panel" onClick="moveLastPanel()"/>
				<portallayout id="pl" onCreate="addPortalChidren();">
				</portallayout>
			</div>
		</window>`,
	);
	const buttons = page.locator("zk=@button"); // "1.Add Panels", "2.Add Panels", "3.move Panel"
	const panelheader1 = page.locator("zk=.z-panel-header:contains(panel1)");
	const panelheader2 = page.locator("zk=.z-panel-header:contains(panel2)");
	const panelheader3 = page.locator("zk=.z-panel-header:contains(panel3)");
	const panelheader4 = page.locator("zk=.z-panel-header:contains(panel4)");
	const panelheader5 = page.locator("zk=.z-panel-header:contains(panel5)");
	const panelheader6 = page.locator("zk=.z-panel-header:contains(panel6)");
	const panel1 = page.locator("zk=.z-panel:contains(panel1)");
	const panel2 = page.locator("zk=.z-panel:contains(panel2)");
	const panel3 = page.locator("zk=.z-panel:contains(panel3)");
	const panel4 = page.locator("zk=.z-panel:contains(panel4)");
	const panel5 = page.locator("zk=.z-panel:contains(panel5)");
	const panel6 = page.locator("zk=.z-panel:contains(panel6)");
	// a drop above the target panel's middle puts the dragged panel above it
	const at = { targetPosition: { x: 3, y: 3 } };
	const below = (lower: typeof panel1, upper: typeof panel1, message: string) =>
		expect
			.poll(async () => (await measure(lower, "positionTop")) > (await measure(upper, "positionTop")), { message })
			.toBe(true);

	// Click on first button
	await buttons.first().click();
	await page.locator("zk=.z-panel-header").first().hover(); // panel1's header

	await panelheader3.dragTo(panelheader1, at);
	await expect(panel3).toBeVisible(); // the drop's change has arrived
	await below(panel1, panel3, "The panel 1 should be below the panel 3");

	await panelheader2.dragTo(panelheader3, at);
	await expect(panel2).toBeVisible(); // the drop's change has arrived
	await below(panel3, panel2, "The panel 3 should be below the panel 2");

	await panelheader1.dragTo(panelheader2, at);
	await expect(panel1).toBeVisible(); // the drop's change has arrived
	await below(panel2, panel1, "The panel 2 should be below the panel 1");

	await waitResponse(); // on iOS, ZK ignores clicks for 500 ms after a drag
	// Click on second button
	await buttons.nth(1).click();

	await panelheader6.dragTo(panelheader4, at);
	await expect(panel6).toBeVisible(); // the drop's change has arrived
	await below(panel4, panel6, "The panel 4 should be below the panel 6");

	await panelheader5.dragTo(panelheader6, at);
	await expect(panel5).toBeVisible(); // the drop's change has arrived
	await below(panel6, panel5, "The panel 6 should be below the panel 5");

	await panelheader4.dragTo(panelheader5, at);
	await expect(panel4).toBeVisible(); // the drop's change has arrived
	await below(panel5, panel4, "The panel 5 should be below the panel 4");

	await waitResponse(); // on iOS, ZK ignores clicks for 500 ms after a drag
	// Click on third button
	await buttons.nth(2).click();
	await expect(page.locator("zk=.z-portalchildren:eq(0) .z-panel:contains(panel6)")).toBeVisible(); // the click's change has arrived

	await panelheader6.dragTo(panelheader3, at);
	await panelheader6.dragTo(panelheader1, at);
	await expect(panel6).toBeVisible(); // the drop's change has arrived
	await below(panel1, panel6, "The panel 1 should be below the panel 6");

	await panelheader1.dragTo(panelheader6, at);
	await expect(panel1).toBeVisible(); // the drop's change has arrived
	await below(panel6, panel1, "The panel 6 should be below the panel 1");
});
