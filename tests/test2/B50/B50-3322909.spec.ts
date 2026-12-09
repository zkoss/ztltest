import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3322909Test.scala.
test("B50-3322909", async ({ page }) => {
	await runZTL(
		`<zk>
			<n:pre xmlns:n="xhtml">

					1.click set setModel , remove items
					2.click set setModel , remove items
					3. in the second time , you will found the emptyMessage is not showing up.

					It only happened when you have a height on listbox
				</n:pre>
			<window>

				<listbox id="test" height="350px"
					emptyMessage="No items match your search">
					<listhead sizable="true">
						<listheader label="Type" width="520px"></listheader>
						<listheader label="Content" hflex="min"></listheader>
						<listheader label="Content" hflex="1"></listheader>
					</listhead>
				</listbox>
				<zscript><![CDATA[
					ArrayList list = new ArrayList();
					list.add("test");
					list.add("test3");
					list.add("test3");
					list.add("test3");
					list.add("test3");
					test.setModel(new ListModelList(list));
				]]></zscript>
				<hlayout>
					<button id="btn1" label="test set model (Add items)">
						<attribute name="onClick"><![CDATA[
							ArrayList list = new ArrayList();
							list.add("test");
							list.add("test3");
							test.setModel(new ListModelList(list));
						]]></attribute>
					</button>
					<button id="btn2" label="test remove items">
						<attribute name="onClick"><![CDATA[
							test.setModel(new ListModelList());
						]]></attribute>
					</button>
				</hlayout>
			</window>
		</zk>`,
	);
	const btn1 = page.locator("zk=$btn1");
	const btn2 = page.locator("zk=$btn2");
	const empty = page.locator("zk=$test").locator("zkn=empty"); // its empty message
	await btn1.click();
	await btn2.click();
	await expect(empty).toContainText("No items match your search");
	await btn1.click();
	await btn2.click();
	await expect(empty).toContainText("No items match your search");
});
