import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z30/Z30_forEachTest.scala.
test("Z30-forEach", async ({ page }) => {
	await runZTL(
		`<window>
			<zscript>
				List items = new java.util.AbstractList() {
					public int size() {
						return 100;
					}
					public Object get(int j) {
						return new Integer(j);
					}
				};
				int end = 50;
			</zscript>
			Show 5 to 50 and select 10.
			<listbox id="l" rows="50">
				<listitem forEach="\${items}" forEachBegin="5" forEachEnd="\${end}"
					selected="\${forEachStatus.index == 10}">
					<listcell label="\${each}"/>
					<listcell label="\${each}"/>
					<listcell label="\${each}"/>
					<listcell label="\${each}"/>
				</listitem>
			</listbox>
		</window>`,
	);
	let i = 5;
	const rows = page.locator("zk=@listitem");
	for (let index = 0; index < 46; index++) {
		await expect(rows.nth(index).locator("zk=@listcell").first()).toHaveText(`${i}`);
		i = i + 1;
	}
	await expect(page.locator("zk=.z-listitem-selected").locator("zk=.z-listcell").first()).toHaveText("10");
});
