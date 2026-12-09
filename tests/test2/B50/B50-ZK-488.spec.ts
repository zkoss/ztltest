import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_488Test.scala.
test("B50-ZK-488", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Drag listitem from left to right</li>
					<li>Drag listitem from right to left</li>
					<li>The bug is fixed if do above without any problem.</li>
				</ol>
			]]></html>
			<hbox>
				<listbox id="lb1" droppable="true" width="100px" height="150px">
					<attribute name="onDrop">
						event.getDragged().setParent(self);
						tb.setValue(event.getDragged().getId() + " in " + self.getId());
					</attribute>
					<listitem id="li1" draggable="true">
						<listcell label="list cell 1">
							<div>div</div>
						</listcell>
					</listitem>
				</listbox>
				<separator spacing="20px" />
				<listbox id="lb2" droppable="true" width="100px" height="150px">
					<attribute name="onDrop">
						event.getDragged().setParent(self);
						tb.setValue(event.getDragged().getId() + " in " + self.getId());
					</attribute>
					<listitem id="li2" draggable="true">
						<listcell label="list cell 2">
							<div>div</div>
						</listcell>
					</listitem>
				</listbox>
			</hbox>
			<textbox id="tb" />
		</zk>`,
	);
	const lb1 = page.locator("zk=$lb1");
	const li1 = page.locator("zk=$li1");
	const lb2 = page.locator("zk=$lb2");
	const li2 = page.locator("zk=$li2");
	const tb = page.locator("zk=$tb");
	const at = { sourcePosition: { x: 5, y: 5 }, targetPosition: { x: 25, y: 25 } };
	await li1.dragTo(lb2, at);
	await expect(tb).toHaveValue("li1 in lb2");
	await li2.dragTo(lb1, at);
	await expect(tb).toHaveValue("li2 in lb1");
});
