import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1878840Test.scala.
test("B30-1878840", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>You can scroll down the listbox to end, and then click the listheader to sort the live data.</n:p>
			<n:p>Then you should't see that the content containing some empty content.</n:p>
			<window title="Live Data Demo" border="normal">
				<script><![CDATA[
					function doScrollDown() {
						var $jq = jq(zk.Widget.$('$list').$n('body'));
						$jq.scrollTop($jq[0].scrollHeight);
						return true;
					}
				]]></script>
				<zscript><![CDATA[
					List items = new org.zkoss.zktest.test2.BigList(100);
					ListModel strset = new ListModelList(items);
					ListitemRenderer render = new ListitemRenderer(){
						public void render(Listitem item, Object data, int index) {
							new Listcell("col - " + data).setParent(item);
							new Listcell("col - " + data).setParent(item);
							new Listcell("col - " + data).setParent(item);
							new Listcell("col - " + data).setParent(item);
							new Listcell("col - " + data).setParent(item);
							new Listcell("col - " + data).setParent(item);
						}
					}
					;
				]]></zscript>
				<listbox id="list" width="400px" rows="20" model="&#36;{strset}" itemRenderer="\${render}">
					<listhead sizable="true">
						<listheader label="Col 1" sort="auto"/>
						<listheader label="Col 2" sort="auto"/>
						<listheader label="Col 3" sort="auto"/>
						<listheader label="Col 1" sort="auto"/>
						<listheader label="Col 2" sort="auto"/>
						<listheader label="Col 3" sort="auto"/>
					</listhead>
				</listbox>
			</window>
		</zk>`,
	);
	const list = page.locator("zk=$list");
	const body = list.locator("zkn=body"); // its scrolling area
	await body.hover();
	await page.mouse.wheel(0, 10000); // to the end
	await waitResponse(); // ZK reports the scroll position 300 ms after a scroll; a redraw before then undoes it
	const header = page.locator("zk=.z-listheader").first();
	// Click on the first header to sort
	await header.click();
	await waitResponse(); // its reply sets the sort direction, which the next click toggles
	// Twice to see the ordering
	await header.click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-listcell:empty")).toHaveCount(0);
});
