import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2075716Test.scala.
test("B35-2075716", async ({ page }) => {
	await runZTL(
		`<window>
			1. Press the "add" button, and see the new column of Portallayout is 50% of right remainder width.
			<separator/>
			2. Press the "remove" button, and see the column disappear.
			<separator/>
			3. If no any error, that is true.
			<button label="add" onClick="add()"/>
			<button label="remove" onClick="remove()"/>
			<portallayout id="cl">
				<portalchildren width="200px" style="padding: 5px">
					<panel height="100px" title="portal" border="normal" maximizable="true" collapsible="true">
						<panelchildren>Panel</panelchildren>
					</panel>
				</portalchildren>
			</portallayout>
			<zscript>
				<![CDATA[
					import org.zkoss.zkmax.zul.Portalchildren;
					import org.zkoss.zul.Spinner;

					Portalchildren[] cc = new Portalchildren[15];
					int count = 0;

					public void add() {
						if (count > 14) return;

						cc[count] = new Portalchildren();
						cc[count].setWidth("50%");
						cc[count].setParent(cl);

						Panel p = new Panel();
						p.setHeight("100px");
						p.setStyle("padding: 5px");
						p.setTitle("portal " + count);
						p.setBorder("normal");


						Panelchildren pc = new Panelchildren();
						Label l = new Label("test");
						l.setParent(pc);
						pc.setParent(p);
						p.setParent(cc[count]);
						count++;
					}
					public void remove() {
						if (count > 0)
							cc[--count].detach();
					}
				]]>
			</zscript>
		</window>`,
	);
	const firstColumn = page.locator("zk=.z-portalchildren").first(); // the column of "portal"
	const newColumn = page.locator("zk=.z-portalchildren:contains(portal 0)");

	// Record total width
	const totalWidth = await prop(page.locator("zk=.z-portallayout"), "offsetWidth");

	// Record width of the first panel
	const firstColumnWidth = await prop(firstColumn, "offsetWidth");

	// Click on add button
	await page.locator("zk=@button:contains(add)").click();

	// Record the remainder width
	const remainderWidth = totalWidth - firstColumnWidth;

	await expectEqualWithin(
		prop(newColumn, "offsetWidth"),
		remainderWidth / 2,
		2,
		"the new column should take half of the remaining width",
	);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
