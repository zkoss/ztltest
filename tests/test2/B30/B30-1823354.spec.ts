import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1823354Test.scala.
test("B30-1823354", async ({ page }) => {
	await runZTL(
		`<zk xmlns:h="http://www.w3.org/1999/xhtml">
			<h:h3> [ 1823354 ] Listbox's content is fixed while vflex = true</h:h3>
			<h:pre>
				While user change outer window's height, listbox wont span it's content.
					</h:pre>
			<window id="win" title="test VFlex!!" sizable="true"
				width="300px" height="300px" border="normal">
				<zscript><![CDATA[
					import java.util.ArrayList;
					ArrayList list = new ArrayList();

					for(int i=1;i<=50;i++)
					{
						list.add("entry "+i);
					}
				]]></zscript>
				<listbox id="libox" width="250px" vflex="true">
					<listhead sizable="true">
						<listheader label="name" sort="auto"/>
					</listhead>
					<listitem forEach="\${list}" label="\${each}"/>
				</listbox>
			</window>
		</zk>`,
	);
	const win = page.locator("zk=$win");
	const cell = page.locator("zk=.z-listcell:eq(0)");
	const originalListCellHeight = await measure(cell, "height");
	const winHeight = await measure(win, "height");
	await dragdropTo(win, { x: 30, y: winHeight - 2 }, { x: 30, y: winHeight * 1.4 });
	await expectEqualWithin(originalListCellHeight, measure(cell, "height"), 1);
});
