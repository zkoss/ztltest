import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3317743Test.scala.
test("B50-3317743", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>1. Click on item 3.</div>
			<div>2. Go to next page.</div>
			<div>3. Click on item 8, but on the blank, NOT on the checkmark.</div>
			<div>4. Go back to page 1. If item 3 is deselected, it is a bug.</div>
			<zscript><![CDATA[
				ListModelList m = new ListModelList();
				for(int i = 0; i < 20; i++)
					m.add(i);
				m.setMultiple(true);
			]]></zscript>
			<listbox id="listbox" onClick="tb.setValue(event.getPageX().toString())" multiple="true" model="\${m}" checkmark="true"
				mold="paging" onCreate="self.setPageSize(5)" />
			<textbox id="tb" />
		</zk>`,
	);
	const tb = page.locator("zk=$tb");
	const items = page.locator("zk=$listbox").locator("zkn=rows").locator("zk=.z-listitem"); // the shown page's items
	const paging = page.locator("zk=@paging");

	await items.nth(3).click({ position: { x: 200, y: 5 } });
	await paging.locator("zk=.z-paging-next").click();
	await expect(items.nth(3)).toHaveText("8"); // the click's change has arrived
	await items.nth(3).click({ position: { x: 200, y: 5 } });

	await expect.poll(async () => parseInt(await prop(tb, "value"))).toBeGreaterThan(200);

	await paging.locator("zk=.z-paging-previous").click();

	await expect(items.nth(3)).toHaveText("3"); // the click's change has arrived
	await expect(page.locator("zk=.z-listitem:eq(3)")).toContainClass("z-listitem-selected");
});
