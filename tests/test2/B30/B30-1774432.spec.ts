import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1774432Test.scala.
test("B30-1774432", async ({ page }) => {
	await runZTL(
		`<window>
			<html><![CDATA[
				To reproduce the bug:
				<ol>
					<li>Select "Item 2"</li>
					<li>Click remove</li>
					<li>Click append</li>
					<li>"Item 3" is appended</li>
					<li>Click append</li>
					<li>"Item 4" is appended</li>
					<li>Click append</li>
				</ol>
				Error Message:
				"Failed to invoke zkTree.setAttr
				el has no properties". And, it shall not appear.
			]]></html>
			<tree id="t" mold="paging" pageSize="3">
				<treechildren id="tc">
					<treeitem>
						<treerow >
							<treecell label="Item 1"/>
						</treerow>
					</treeitem>
					<treeitem>
						<treerow >
							<treecell id="item2" label="Item 2"/>
						</treerow>
					</treeitem>
				</treechildren>
			</tree>
			<zscript>
				int count =2;
				public void append() {
					count++;
					Treeitem ti = new Treeitem("Item "+count);
					Treechildren tc = t.getTreechildren();
					ti.setParent(tc);
				}
				public void remove() {
					Treeitem ti = t.getSelectedItem();
					if (ti != null) ti.detach();
					else alert("You have to select an item first");
				}
				public void removeLast() {
					List kids = t.getTreechildren().getChildren();
					if (!kids.isEmpty())
						kids.get(kids.size() - 1).detach();
				}
			</zscript>
			<button id="append" label="append" onClick="append()"/>
			<button id="remove" label="remove" onClick="remove()"/>
			<button id="removelast" label="remove last" onClick="removeLast()"/>
			<button id="redraw" label="redraw" onClick="t.invalidate()"/>
		</window>`,
	);
	const t = page.locator("zk=$t");
	const tc = page.locator("zk=$tc");
	const item2 = page.locator("zk=$item2");
	const append = page.locator("zk=$append");
	const remove = page.locator("zk=$remove");
	const removelast = page.locator("zk=$removelast");
	const redraw = page.locator("zk=$redraw");
	const rows = t.locator("zkn=rows"); // the table body that holds its rows
	const paging = t.locator("zk=@paging");
	const error = page.locator("zk=.z-error");

	await item2.click();
	await remove.click();
	await expect(item2).toHaveCount(0);
	await expect(error).toHaveCount(0);
	await append.click();
	await expect(nChildren(tc)).toBe(2);
	await expect(prop(rows, "rows.length")).toBe(2);
	await expect(error).toHaveCount(0);
	await append.click();
	await expect(nChildren(tc)).toBe(3);
	await expect(prop(rows, "rows.length")).toBe(3);
	await expect(error).toHaveCount(0);
	await append.click();
	await expect(paging).toBeVisible(); // the click's change has arrived
	await expect(error).toHaveCount(0);
	await expect(paging).toBeVisible();
	await removelast.click();
	await expect(paging).toBeHidden(); // the click's change has arrived
	await removelast.click();
	await expect(nChildren(tc)).toBe(2);
	await expect(prop(rows, "rows.length")).toBe(2);
	await expect(error).toHaveCount(0);
	await expect(paging).toBeHidden();
	await redraw.click();
	await waitResponse(); // the checks below must see the redrawn tree
	await expect(prop(rows, "rows.length")).toBe(2);
	await expect(error).toHaveCount(0);
	await expect(paging).toBeHidden();
});
