import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2448987Test.scala.
test("B30-2448987", async ({ page }) => {
	await runZTL(
		`<?page id="testZul" title=" New ZUL Title" cacheable="false"
			language="xul/html" zscriptLanguage="Java" contentType="text/html;charset=UTF-8"?>
		<window>
			<html><![CDATA[
				<ol>
					<li>You shall see the listbox in the order of item4,item0,item1,item2,item3,item5,item6,item7,item8,item9</li>
					<li>Otherwise, it is a bug</li>
					<li>Done</li>
				</ol>
			]]>

			</html>
			<zscript><![CDATA[
				ListModelList model = new ListModelList(new ArrayList(10), true);
				for (int j = 0; j < 10; ++j) {
					model.add("item"+j);
				}
				List subList = model.subList(0, 5);
				Collections.rotate(subList, +1);
			]]></zscript>
			<listbox model="\${model}"/>
		</window>`,
	);
	await expect(page.locator("zk=.z-listitem:eq(0)")).toHaveText("item4");
	await expect(page.locator("zk=.z-listitem:eq(1)")).toHaveText("item0");
	await expect(page.locator("zk=.z-listitem:eq(2)")).toHaveText("item1");
	await expect(page.locator("zk=.z-listitem:eq(3)")).toHaveText("item2");
	await expect(page.locator("zk=.z-listitem:eq(4)")).toHaveText("item3");
	await expect(page.locator("zk=.z-listitem:eq(5)")).toHaveText("item5");
	await expect(page.locator("zk=.z-listitem:eq(6)")).toHaveText("item6");
	await expect(page.locator("zk=.z-listitem:eq(7)")).toHaveText("item7");
	await expect(page.locator("zk=.z-listitem:eq(8)")).toHaveText("item8");
	await expect(page.locator("zk=.z-listitem:eq(9)")).toHaveText("item9");
	await expect(page.locator("zk=.z-listitem")).toHaveCount(10);
});
