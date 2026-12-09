import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2105802Test.scala.
test("B30-2105802", async ({ page }) => {
	await runZTL(
		`<window title="Trees" border="normal">
			When you click the "Add/Remove Child" button, and then the treeitem's icon should disappear.
			<tree id="tree" width="90%" rows="5">
				<treecols sizable="true">
					<treecol label="Name"/>
					<treecol label="Description"/>
				</treecols>
				<treechildren>
					<treeitem id="ti">
						<treerow id="tr">
							<treecell label="Item 1"/>
							<treecell label="Item 1 description"/>
						</treerow>
					</treeitem>
				</treechildren>
			</tree>
			<button onClick="addRemove()" label="Add/Remove Child"/>
			<zscript>
				addRemove() {
					tc2=new Treechildren();
					tc2.parent=ti;
					Messagebox.show("Added..., and you should see the arrow icon on the treeitem.", null, Messagebox.OK, Messagebox.INFORMATION, 0, new EventListener() {
						public void onEvent(Event event) throws Exception {
							tc2.detach();
							alert("Removed..., and you shouldn't see the arrow icon");
						}
					});

				}
			</zscript>
		</window>`,
	);
	const icon = page.locator("zk=.z-tree-icon");
	await page.locator("zk=@button").click();
	await expect(icon).toHaveCount(1);
	const alert = page.locator('zk=@window[title="ZK Test"]'); // ZK's alert
	await alert.locator("zk=@button").click();
	await expect(icon).toHaveCount(0);
});
