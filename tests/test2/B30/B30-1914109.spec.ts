import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1914109Test.scala.
test("B30-1914109", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:ol>
				<n:li>
					Click set a smaller height button, and you should see the listbox
					is shorter and has a scroll bar
				</n:li>
			</n:ol>
			<window title="Live Data Demo" border="normal">
				<button label="set a smaller height" onClick='list.height="150px"'/>
				<zscript><![CDATA[
					List items = new org.zkoss.zktest.test2.BigList(100);
					ListModel strset = new ListModelList(items);
					ListitemRenderer render = new ListitemRenderer(){
						public void render(Listitem item, Object data, int index) {
							new Listcell("col - " + item.getIndex()).setParent(item);
							new Listcell("col - " + item.getIndex()).setParent(item);
							new Listcell("col - " + item.getIndex()).setParent(item);
							new Listcell("col - " + item.getIndex()).setParent(item);
							new Listcell("col - " + item.getIndex()).setParent(item);
						}
					}
					;
				]]></zscript>
				<listbox id="list" width="100%" model="&#36;{strset}" itemRenderer="\${render}" mold="paging" pagingPosition="both">
					<listhead sizable="true">
						<listheader label="Col 1" sort="auto"/>
						<listheader label="Col 2" sort="auto"/>
						<listheader label="Col 3" sort="auto"/>
						<listheader label="Col 4" sort="auto"/>
						<listheader label="Col 5" sort="auto"/>
					</listhead>
				</listbox>
			</window>
		</zk>`,
	);
	const list = page.locator("zk=$list");
	const height = await measure(list, "outerHeight");
	const scrollH = await measure(list, "scrollHeight");
	await page.locator("zk=@button").click();
	await expect(measure(list, "outerHeight")).toBeLessThan(height);
	await expect(measure(list, "outerHeight")).toBeLessThan(200);
	await expect(measure(list, "scrollHeight")).toBeLessThan(scrollH);
});
