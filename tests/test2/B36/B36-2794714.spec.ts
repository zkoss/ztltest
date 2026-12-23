import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2794714Test.scala.
test("B36-2794714", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ul>
					<li>Click "HIDE ALL" button</li>
					<li>You sould not see any exception</li>
				</ul>
			]]></html>
			<zscript>
				import java.util.*;

				List items = new org.zkoss.zktest.test2.BigList(100);	//a big list of Integer
			</zscript>
			<listbox id="listbox" mold="paging">
				<listitem forEach="&#36;{items}">
					<listcell label="&#36;{each}-1" />
					<listcell label="&#36;{each}-2" />
					<listcell label="&#36;{each}-3" />
					<listcell label="&#36;{each}-4" />
				</listitem>
			</listbox>
			<button id="btn" label="HIDE ALL">
				<attribute name="onClick"><![CDATA[
					import java.util.*;
					for (Component c: listbox.getItems()){
						c.setVisible(false);
					}
					listbox.invalidate();
					new Label("hi").setPage(page);
				]]></attribute>
			</button>
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	await expect(page.locator("zk=@label")).toHaveText("hi"); // the click's change has arrived
	await expect(page.locator("zk=.z-window-highlighted")).toHaveCount(0);
});
