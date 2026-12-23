import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2067Test.scala.
test("B70-ZK-2067", async ({ page }) => {
	await runZTL(
		`<window id="wd" border="normal" width="400px" title="Popup in Overlapping and Modaling Window">
			<tree onClick="wd.doOverlapped();wd.doModal();">
				<treecols>
					<treecol/>
				</treecols>
				<treechildren>
					<treeitem>
						<treerow>
							<treecell label="Click me should not show any error." popup="pp"/>
						</treerow>
					</treeitem>
				</treechildren>
			</tree>
			<popup id="pp">
				<label value="Popup"/>
			</popup>
		</window>`,
	);
	await page.locator("zk=.z-treecell").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error"), "should see no javascript error").toHaveCount(0);
});
