import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1822517Test.scala.
test("B30-1822517", async ({ page }) => {
	await runZTL(
		`<window>
			<html><![CDATA[
				1. Reload page.<br/>
				2. Press change1 to syncModel of the 1st Listbox, it show 3 new Listitems.<br/>
				3. Press change2 to syncModel of the 2nd Listbox, it should show 3 new Listitems but NONE is shown.<br/>
				4. Reload page.<br/>
				5. Press change3 to syncModel of the 2nd Listbox, it show 4 new Listitems.<br/>
				6. Press change3 to syncModel of the 2nd Listbox again, it should still show 4 Listitems but it shows nothing. (Looks something wrong with reuse existing Listitem)<br/>

				<p>The difference between 2 Listbox is the renderer. </p>
				<ul><li>1st Listbox use renderer which form listitem - listcell (2 level of nested components)</li>
					<li>2nd Listbox use renderer which form listitem - listcell - label (3 level of nested components)</li></ul>
			]]></html>
			<zscript>
				import java.util.*;
				public List m = new ArrayList(6);
				m.add("k1");
				m.add("k2");
				m.add("k3");

				public ListModel lm1 = new ListModelList(m);

				//listitem - listcell
				public class Rend1 implements ListitemRenderer {
					public void render(Listitem item, Object obj, int index)
					{
						String entry = (String)obj;
						Listcell cell = new Listcell(entry);
						cell.setParent(item);
					}
				}

				//listitem - listcell - label
				public class Rend2 implements ListitemRenderer {
					public void render(Listitem item, Object obj, int index)
					{
						String entry = (String)obj;
						Listcell cell = new Listcell();
						new Label(entry).setParent(cell);
						cell.setParent(item);
					}
				}

				public ListitemRenderer rend1 = new Rend1();
				public ListitemRenderer rend2 = new Rend2();

				public void change1()
				{
					public List m2 = new ArrayList(6);
					m2.add("change1.key1");
					m2.add("change1.key2");
					m2.add("change1.key3");

					ListModel lm2 = new ListModelList(m2);

					l1.setModel(lm2);
				}

				public void change2()
				{
					public List m2 = new ArrayList(6);
					m2.add("change2.key1");
					m2.add("change2.key2");
					m2.add("change2.key3");

					ListModel lm2 = new ListModelList(m2);

					l2.setModel(lm2);
				}

				public void change3()
				{
					public List m2 = new ArrayList(6);
					m2.add("change3.val1");
					m2.add("change3.val2");
					m2.add("change3.val3");
					m2.add("change3.val4");

					ListModel lm2 = new ListModelList(m2);

					l2.setModel(lm2);
				}
			</zscript>
			<groupbox><caption label="1st Listbox (listcell with label prop)"/>
				<listbox model="\${lm1}" itemRenderer="\${rend1}" id="l1">
				</listbox>
			</groupbox>
			<groupbox><caption label="2nd Listbox (listcell with a label child)"/>
				<listbox model="\${lm1}" itemRenderer="\${rend2}" id="l2">
				</listbox>
			</groupbox>
			<button id="btn1" onClick="change1()" label="change1"/>
			<button id="btn2" onClick="change2()" label="change2"/>
			<button id="btn3" onClick="change3()" label="change3"/>
		</window>`,
	);
	const l1 = page.locator("zk=$l1");
	const l2 = page.locator("zk=$l2");
	const items1 = l1.locator("zk=@listitem");
	const items2 = l2.locator("zk=@listitem");

	let firstItemId = await items1.first().getAttribute("id");
	await page.locator("zk=$btn1").click();
	await expect(page.locator(`[id="${firstItemId}"]`)).toHaveCount(0); // the click's change has arrived
	await expect(items1).toHaveCount(3);
	await expect(prop(items1.nth(0).locator("div").first(), "innerHTML")).toBe("change1.key1");
	await expect(prop(items1.nth(1).locator("div").first(), "innerHTML")).toBe("change1.key2");
	await expect(prop(items1.nth(2).locator("div").first(), "innerHTML")).toBe("change1.key3");

	firstItemId = await items2.first().getAttribute("id");
	await page.locator("zk=$btn2").click();
	await expect(page.locator(`[id="${firstItemId}"]`)).toHaveCount(0); // the click's change has arrived
	await expect(items2).toHaveCount(3);
	await expect(prop(items2.nth(0).locator("zk=@label"), "innerHTML")).toBe("change2.key1");
	await expect(prop(items2.nth(1).locator("zk=@label"), "innerHTML")).toBe("change2.key2");
	await expect(prop(items2.nth(2).locator("zk=@label"), "innerHTML")).toBe("change2.key3");

	for (let i = 0; i < 3; i++) {
		firstItemId = await items2.first().getAttribute("id");
		await page.locator("zk=$btn3").click();
		await expect(items2).toHaveCount(4);
		await expect(prop(items2.nth(0).locator("zk=@label"), "innerHTML")).toBe("change3.val1");
		await expect(prop(items2.nth(1).locator("zk=@label"), "innerHTML")).toBe("change3.val2");
		await expect(prop(items2.nth(2).locator("zk=@label"), "innerHTML")).toBe("change3.val3");
		await expect(prop(items2.nth(3).locator("zk=@label"), "innerHTML")).toBe("change3.val4");
	}
});
