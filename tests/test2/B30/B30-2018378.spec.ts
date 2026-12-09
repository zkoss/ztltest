import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2018378Test.scala.
test("B30-2018378", async ({ page }) => {
	await runZTL(
		`<?page id="testZul" title=" New ZUL Title" cacheable="false"
			language="xul/html" zscriptLanguage="Java" contentType="text/html;charset=UTF-8"?>
		<zk>
			<html><![CDATA[
				1. You should see listbox with item0 ~ item19.<br/>
				2. Press buton "remove previous item" and you should see the 1st item is removed
				from the listbox (item0).<br/>
				3. Press the button again, you should see item1 is removed.<br/>
				4. Done.<br/>
			]]></html>
			<window>
				<zscript><![CDATA[
					List lst = new ArrayList(20);
					ListModel model = new ListModelList(lst, true);
					for(int j = 0; j < 20; ++j) {
						lst.add("item"+ j);
					}
				]]></zscript>
				<listbox model="\${model}" rows="10"/>
				<button label="remove previous item" onClick='Iterator it = model.listIterator(1);
					it.previous(); it.remove();'/>
			</window>
		</zk>`,
	);
	await expect(page.locator("zk=@listitem:first")).toHaveText("item0");
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=@listitem:first")).toHaveText("item1");
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=@listitem:first")).toHaveText("item2");
});
