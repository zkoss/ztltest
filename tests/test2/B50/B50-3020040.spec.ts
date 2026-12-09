import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3020040Test.scala.
test("B50-3020040", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ul>
					<li>Click "Unselect first", and then "item 2" and "item 3" shall remain selected</li>
				</ul>
			]]></html>

			<listbox id="box" multiple="true" checkmark="true">
				<listhead>
					<listheader label="Index"/>
				</listhead>
				<listitem label="item 1" selected="true"/>
				<listitem label="item 2" selected="true"/>
				<listitem label="item 3" selected="true"/>
			</listbox>
			<button id="btn" label="Unselect first" onClick="box.removeItemFromSelection(box.getItemAtIndex(0))"/>
		</zk>`,
	);
	const items = page.locator("zk=$box").locator("zkn=rows").locator("zk=.z-listitem"); // the items in its rows
	await page.locator("zk=$btn").click();
	await waitResponse(); // the checks below must see the reply
	await expect(items.nth(1)).toContainClass("z-listitem-selected");
	await expect(items.nth(2)).toContainClass("z-listitem-selected");
});
