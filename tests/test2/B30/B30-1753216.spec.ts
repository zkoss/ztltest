import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1753216Test.scala.
test("B30-1753216", async ({ page }) => {
	await runZTL(
		`<zk>
			If no error occur, it is right.
			<tree mold="paging" pageSize="3">
				<treechildren>
					<treeitem id="ti0" selected="true" onOpen="onOpen(event, 4)" open="false">
						<treerow>
							<treecell label="Add onOpen"/>
						</treerow>
						<treechildren id="tch">
						</treechildren>
					</treeitem>
				</treechildren>
			</tree>
			<zscript><![CDATA[
				void onOpen(Event evt, int cnt) {
					if (evt.open) {
						for (int j = 1; j <= cnt; ++j) {
							Treeitem ti = new Treeitem();
							Treerow tr = new Treerow();
							new Treecell("new " + j).setParent(tr);
							tr.setParent(ti);
							ti.setParent(tch);
						}

					}
				}
			]]></zscript>
		</zk>`,
	);
	await expect(page.locator("zk=@window")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
	await page.locator("zk=$ti0").locator("zkn=open").click(); // its open icon
	await expect(page.locator("zk=@window")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
