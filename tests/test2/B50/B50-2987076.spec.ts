import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2987076Test.scala.
test("B50-2987076", async ({ page }) => {
	await runZTL(
		`<zk>
			<button id="setBtn" onClick='tr.tooltiptext="row"'/>
			<button id="getBtn" onClick='msg.value = tr.tooltiptext'/>
			<label id="msg"/>
			<tree>
				<treechildren>
					<treeitem>
						<treerow id="tr">
							<treecell>
								Item 1
							</treecell>
						</treerow>
					</treeitem>
				</treechildren>
			</tree>
		</zk>`,
	);
	await page.locator("zk=$setBtn").click();
	await page.locator("zk=$getBtn").click();
	await expect(prop(page.locator("zk=$msg"), "innerHTML")).toBe("row");
});
