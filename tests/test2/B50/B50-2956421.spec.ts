import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2956421Test.scala.
test("B50-2956421", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click a1 and the first item shall be selected</li>
					<li>Click b1 and the second item shall be selected</li>
				</ol>
			]]></html>
			<listbox width="200px">
				<listhead>
					<listheader label="col1" />
					<listheader label="col2" />
				</listhead>
				<listitem id="item1">
					<listcell id="a1" label="a1"/>
					<listcell label="a2"/>
				</listitem>
				<listitem  id="item2">
					<listcell id="b1" label="b1" onClick=""/>
					<listcell label="b2" />
				</listitem>
			</listbox>
		</zk>`,
	);
	const item1 = page.locator("zk=$item1");
	const item2 = page.locator("zk=$item2");
	await page.locator("zk=$a1").click();
	await expect(item1).toContainClass("z-listitem-selected");
	await page.locator("zk=$b1").click();
	await expect(item2).toContainClass("z-listitem-selected");
	await expect(item1).not.toContainClass("z-listitem-selected");
});
