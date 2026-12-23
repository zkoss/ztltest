import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1806152Test.scala.
test("B30-1806152", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				In IE, if model size is zero (start from zero or after clear)
				then when add new one in to model, the listbox will miss the onRender au
				event which should send to server,
				but it is work in FF.<br/>
				<br/>
			]]></html>
			<button id="btn" label="add" onClick="add()" />
			<listbox id="lb"/>
			<zscript>
				ListModelList model = new ListModelList();
				//model.add("Item 1");
				lb.setModel(model);
				public void add(){
					if(model.size()>10){
						model.clear();
					}else{
						model.add(">>Item Y :"+new java.util.Date());
					}
				}
			</zscript>
		</zk>`,
	);
	const btn = page.locator("zk=$btn");
	const lb = page.locator("zk=$lb");
	await expect(nChildren(lb)).toBe(0);
	await btn.click();
	await expect(nChildren(lb)).toBe(1);
	await expect(firstChild(lb)).toContainText(">>Item Y :");
	await btn.click();
	await expect(nChildren(lb)).toBe(2);
	await expect(lastChild(lb)).toContainText(">>Item Y :");
	await btn.click();
	await expect(nChildren(lb)).toBe(3);
	// assumed the height of the label is 15px
	await expect(measure(lb, "outerHeight")).toBeGreaterThan(15 * 3);
	await expect(page.locator("zk=@listitem:odd")).toContainClass("z-listbox-odd");
});
