import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3219005Test.scala.
test("B50-3219005", async ({ page }) => {
	await runZTL(
		`<zk>
			Please click the "delete item5" and the last one should be "item 11" not "item 12".(ZK CE and PE version only)
			<zscript>
				<![CDATA[
					import java.util.*;

					List datas = new ArrayList();
					for(int i=1;i<=15;i++){
						datas.add("item "+i);
					}
					ListModel model = new ListModelList(datas,true);
				]]>
			</zscript>
			<grid model="\${model}" mold="paging" pageSize="10"/>
			<button label="delete item5">
				<attribute name="onClick">
					<![CDATA[
						Collection m = (Collection)model;
						m.remove(model.getElementAt(5));
					]]>
				</attribute>
			</button>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=@row:last")).toContainText("11");
});
