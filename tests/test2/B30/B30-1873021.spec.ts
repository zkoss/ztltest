import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1873021Test.scala.
test("B30-1873021", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				If you did not see any Exception like below, then it is OK.<br/>
				<br/>
				java.lang.IndexOutOfBoundsException: Index: 16, Size: 4<br/>
					at org.zkoss.zk.ui.AbstractComponent$ChildIter.<init>(AbstractComponent.java:1606)<br/>
					at org.zkoss.zk.ui.AbstractComponent$ChildIter.<init>(AbstractComponent.java:1599)<br/>
					at org.zkoss.zk.ui.AbstractComponent$1.listIterator(AbstractComponent.java:234)<br/>
					at java.util.AbstractSequentialList.get(AbstractSequentialList.java:71)<br/>
					at org.zkoss.zul.Listbox$1.get(Listbox.java:168)<br/>
					at org.zkoss.zul.Listbox.getItemAtIndex(Listbox.java:490)<br/>
					at org.zkoss.zul.Listbox.onInitRender(Listbox.java:1331)<br/>
					at sun.reflect.NativeMethodAccessorImpl.invoke0(Native Method)<br/>
					at sun.reflect.NativeMethodAccessorImpl.invoke(NativeMethodAccessorImpl.java:39)<br/>
			]]></html>
			<window title="Live Data Demo" border="normal">
				<zscript>
					String[] data = new String[3];
					for(int j=0; j &lt; data.length; ++j) {
						data[j] = "option "+j;
					}
					ListModel strset = new SimpleListModel(data);
				</zscript>
				<listbox id="list" width="200px" rows="10" model="&#36;{strset}">
					<listhead>
						<listheader label="Load on Demand" sort="auto"/>
					</listhead>
				</listbox>
			</window>
		</zk>`,
	);
	const list = page.locator("zk=$list");
	await expect(list).toHaveCount(1);
	await expect(list.locator("zk=.z-listcell")).toHaveCount(3);
});
