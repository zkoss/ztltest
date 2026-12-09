import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3030342Test.scala.
test("B50-3030342", async ({ page }) => {
	await runZTL(
		`<zk>
			<html>
				<![CDATA[
					<ol>
						<li>Check "David", "Thomas" and "Steven" in the listbox</li>
					</ol>
				]]>
			</html>
			<listbox id="listbox" width="100px">
				<attribute name="onCreate"><![CDATA[
					List list = new ArrayList();
					list.add("David");
					list.add("Thomas");
					list.add("Steven");

					listbox.setModel(new ListModelList(list));
				]]></attribute>
			</listbox>
		</zk>`,
	);
	const cells = page.locator("zk=$listbox").locator("zkn=rows").locator("zk=.z-listcell"); // the cells in its rows
	await expect(cells.nth(0)).toContainText("David");
	await expect(cells.nth(1)).toContainText("Thomas");
	await expect(cells.nth(2)).toContainText("Steven");
});
