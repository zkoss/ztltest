import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2075781Test.scala.
test("B35-2075781", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		F35-2002986.zul

		{{IS_NOTE
			Purpose:

			Description:

			History:
				Thu Jun 26 19:11:57 TST 2008, Created by gracelin
		}}IS_NOTE

		Copyright (C) 2008 Potix Corporation. All Rights Reserved.

		{{IS_RIGHT
		}}IS_RIGHT
		-->
		<window>
			1. Press the &quot;add&quot; button, and see the new column of columnlayout is 50% of right remainder width.
			<separator/>
			2. Press the &quot;remove&quot; button, and see the column disappear.
			<separator />
			3. it shouldn't pop-up error window when click remove.

			<columnlayout id="cl">
				<columnchildren id="ch" width="200px" style="padding: 5px">
					<panel height="100px" title="column" border="normal"
						maximizable="true" collapsible="true">
						<panelchildren>Panel</panelchildren>
					</panel>
				</columnchildren>
			</columnlayout>

			<zscript>
				import org.zkoss.zkmax.zul.Columnchildren;
				import org.zkoss.zul.Spinner;

				Columnchildren[] cc = new Columnchildren[15];
				int count = 0;

				public void add() {
					if (count > 14) return;

					cc[count] = new Columnchildren();
					cc[count].setId("ch"+count);
					cc[count].setWidth("50%");
					cc[count].setParent(cl);

					Panel p = new Panel();
					p.setHeight("100px");
					p.setStyle("padding: 5px");
					p.setTitle("column " + count);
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
			</zscript>

			<button id="add" label="add" onClick="add()" />
			<button id="remove" label="remove" onClick="remove()" />
		</window>`,
	);
	// button add
	const add = page.locator("zk=$add");
	await add.click();

	// column added
	const ch1 = page.locator("zk=$ch0");
	await expect(ch1).toHaveCount(1);

	// Column size 50% of remainder width
	const cl = page.locator("zk=@columnlayout");
	const c1 = page.locator("zk=$ch0");
	const w = await measure(cl, "width");
	await expectEqualWithin(Math.trunc((w - 200) / 2), measure(c1, "width"), 2);

	// button remove
	const remove = page.locator("zk=$remove");
	await remove.click();

	// Column removed
	await expect(ch1).toHaveCount(0);

	// No error message
	await expect(page.locator("zk=.z-messagebox-error")).toHaveCount(0);
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
