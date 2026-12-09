import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3167027Test.scala.
test("B50-3167027", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click "add node" button.</li>
					<li>A "new item" shall appear.</li>
				</ol>
			]]></html>
			<button label="add node">
				<attribute name="onClick"><![CDATA[
					Treerow tr = new Treerow();
					item.appendChild(tr);
					tr.appendChild(new Treecell("new Item"));
				]]></attribute>
			</button>
			<tree>
				<treechildren>
					<treeitem id="item"/>
				</treechildren>
			</tree>
		</zk>`,
	);
	const cell = page.locator("zk=@treecell:eq(0)");
	await expect(cell).toHaveCount(0);
	await page.locator("zk=@button").click();
	await expect(cell).toBeVisible();
	await expect(cell).toContainText("new Item");
});
