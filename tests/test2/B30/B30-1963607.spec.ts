import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1963607Test.scala.
test("B30-1963607", async ({ page }) => {
	await runZTL(
		`<window title="Load more than one page at a time">
			<paging pageSize="5" id="pg"/>
			<listbox id="l" mold="paging" paginal="\${pg}">
				<listhead/>
			</listbox>
			<button label="Test Listbox">
				<attribute name="onClick"><![CDATA[
					for (int i = 0; i < 6; i++)
						new Listitem("li"+i).setParent(l);
				]]></attribute>
			</button>
			<grid mold="paging" pageSize="5">
				<columns/>
				<rows id="rows"/>
			</grid>
			<button label="Test Grid">
				<attribute name="onClick"><![CDATA[
					for (int i = 0; i < 6; i++) {
						Row r= new Row();
						new Label("r" + i).setParent(r);
						r.setParent(rows);
					}
				]]></attribute>
			</button>

		</window>`,
	);
	await page.locator("zk=@button:eq(0)").click(); // "Test Listbox"
	await expect(page.locator("zk=span.z-paging-text:first")).not.toHaveText("/ 1");
	await expect(page.locator("zk=@listitem:visible")).toHaveCount(5);
	await page.locator("zk=@button:eq(1)").click(); // "Test Grid"
	await expect(page.locator("zk=span.z-paging-text:last")).not.toHaveText("/ 1");
	await expect(page.locator("zk=@row:visible")).toHaveCount(5);
});
