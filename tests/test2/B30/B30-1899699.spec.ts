import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1899699Test.scala.
test("B30-1899699", async ({ page }) => {
	await runZTL(
		`<zk:window xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
			xmlns:zk="http://www.zkoss.org/2005/zul"
			xmlns:a="http://www.zkoss.org/2005/zk/annotation"
			xsi:schemaLocation="http://www.zkoss.org/2005/zul
			http://www.zkoss.org/2005/zul/zul.xsd "
			id="prova" border="normal" width="100%" height="250"
			contentStyle="position:relative;">
			<zk:label value="Check column size in listbox is correct"></zk:label>
			<zk:listbox id="vociPreventivoList" rows="10" width="100%">
				<zk:listhead>
					<zk:listheader width="20%" label="Descrizione (20%)"
						align="right" />
					<zk:listheader width="10%" label="Quantita(10" align="right" />
					<zk:listheader width="20%" label="Imponibile (20%)"
						align="right" />
					<zk:listheader width="20%" label="Iva(20%)" align="right" />
					<zk:listheader width="20%" label="Totale (20%)" align="right" />
				</zk:listhead>
				<zk:listitem>
					<zk:listcell>aaa</zk:listcell>
					<zk:listcell>aaa</zk:listcell>
					<zk:listcell>aaa</zk:listcell>
					<zk:listcell>aaa</zk:listcell>
					<zk:listcell>aaa</zk:listcell>
				</zk:listitem>
				<zk:listitem>
					<zk:listcell>bbb</zk:listcell>
					<zk:listcell>bbb</zk:listcell>
					<zk:listcell>bbb</zk:listcell>
					<zk:listcell>bbb</zk:listcell>
					<zk:listcell>bbb</zk:listcell>
				</zk:listitem>
			</zk:listbox>
		</zk:window>`,
	);
	const fullwidth = await measure(page.locator("zk=@listhead"), "width");
	const percents = [20, 10, 20, 20, 20];
	for (let i = 0; i < 5; i++) {
		const header = page.locator("zk=@listheader").nth(i);
		await expectEqualWithin(percents[i], Math.trunc(((await measure(header, "width")) * 100) / fullwidth), 2);
	}
	for (let k = 0; k < 2; k++) {
		const jqselector = `zk=@listitem:eq(${k}) @listcell`;
		for (let m = 0; m < 5; m++) {
			const listcell = page.locator(jqselector).nth(m);
			await expectEqualWithin(percents[m], Math.trunc(((await measure(listcell, "width")) * 100) / fullwidth), 2);
		}
	}
});
