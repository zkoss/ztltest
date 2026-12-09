import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2017848Test.scala.
test("B30-2017848", async ({ page }) => {
	await runZTL(
		`<?page id="testZul" title=" New ZUL Title" cacheable="false"
			language="xul/html" zscriptLanguage="Java" contentType="text/html;charset=UTF-8"?>
		<zk>
			<html><![CDATA[
				<ol>
					<li>You should see listbox with item0 to item19.</li>
					<li>Press Button "remove 1st item" and you should see the 1st item (item0) is removed from the listbox.</li>
					<li>Press the button again, you should see item1 is removed.</li>
				</ol>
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
				<button label="remove 1st item"
					onClick='Iterator it = model.iterator(); it.next(); it.remove()'/>
			</window>
		</zk>`,
	);
	await expect(page.locator("zk=@listitem:first")).toHaveText("item0");
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=@listitem:first")).toHaveText("item1");
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=@listitem:first")).toHaveText("item2");
});
