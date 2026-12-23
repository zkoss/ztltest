import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3309174Test.scala.
test("B50-3309174", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click "remove 20" button.</li>
					<li>The first of item shall be "item 20"</li>
				</ol>
			]]></html>
			<window>
				<custom-attributes org.zkoss.zul.grid.rod="false" />
				<zscript><![CDATA[
					import java.util.*;
					import org.zkoss.zul.*;
					import org.zkoss.zk.ui.event.*;
					import org.zkoss.zk.ui.event.EventListener;
					List list = new ArrayList();
					for (int i = 0; i < 200; i++)
						list.add("item " + i);
					ListModelList model = new ListModelList(list);
				]]></zscript>
				<button id="btn" label="remove 20">
					<attribute name="onClick"><![CDATA[
						for (int i = 0; i < 20; i++)
							model.remove(0);
					]]></attribute>
				</button>
				<grid id="grid" model="\${model}" width="100px" height="250px" />
			</window>
		</zk>`,
	);
	const body = page.locator("zk=$grid").locator("zkn=body"); // its scrolling area
	await page.locator("zk=$btn").click();
	await expect(body.locator("zk=.z-row").first()).toContainText("20");
});
