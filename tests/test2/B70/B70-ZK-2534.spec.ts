import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2534Test.scala.
test("B70-ZK-2534", async ({ page }) => {
	await runZTL(
		`<zk>
			<custom-attributes org.zkoss.zul.listbox.rod="false" />
			<listbox multiple="true" checkmark="true">
				<listhead>
					<listheader hflex="min" />
					<listheader label="Name" />
				</listhead>
				<listitem>
					<listcell />
					<listcell label="David" />
				</listitem>
				<listitem selectable="false">
					<listcell />
					<listcell label="Thomas" />
				</listitem>
				<listitem>
					<listcell />
					<listcell label="Lukas" />
				</listitem>
				<listitem selectable="false">
					<listcell />
					<listcell label="Jens" />
				</listitem>
			</listbox>
		</zk>`,
	);
	await page.locator("zk=.z-listheader-checkable").click(); // the header's select-all checkbox
	const evens = page.locator("zk=.z-listitem:even"); // "David" and "Lukas"
	for (let i = 0; i <= 1; i++) {
		const even = evens.nth(i);
		await expect(even).toContainClass("z-listitem-selected");
	}
});
