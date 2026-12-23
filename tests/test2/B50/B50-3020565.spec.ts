import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3020565Test.scala.
test("B50-3020565", async ({ page }) => {
	await runZTL(
		`<zk>
			<tabbox>
				<tabs>
					<tab label="a" />
					<tab label="b" id="b"/>
				</tabs>
				<tabpanels>
					<tabpanel>Click "header" and then "item" buttons. Then, click the "b" tab to see
						the listbox has a header and an item.</tabpanel>
					<tabpanel>
						<listbox id="lb" width="300px"></listbox>
					</tabpanel>
				</tabpanels>
			</tabbox>

			<button id="btn" label="header">
				<attribute name="onClick"><![CDATA[
					Listhead listhead = new Listhead();
					listhead.appendChild(new Listheader("header"));
					listhead.setParent(lb);
				]]></attribute>
			</button>
			<button id="btn1" label="item">
				<attribute name="onClick"><![CDATA[
					lb.appendChild(new Listitem("item"));
				]]></attribute>
			</button>
			<button id="btn2" label="all">
				<attribute name="onClick"><![CDATA[
					Listhead listhead = new Listhead();
					listhead.appendChild(new Listheader("header"));
					listhead.setParent(lb);

					for(int i = 0; i < 20;i++)
						lb.appendChild(new Listitem("item"));

				]]></attribute>
			</button>
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	await page.locator("zk=$btn1").click();
	await page.locator("zk=$b").click();
	await expect(page.locator("zk=@listbox @listheader")).toHaveCount(1);
	await expect(page.locator("zk=@listbox @listitem")).toHaveCount(1);
});
