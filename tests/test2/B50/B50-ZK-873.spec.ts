import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_873Test.scala.
test("B50-ZK-873", async ({ page }) => {
	await runZTL(
		`<zk>
			<div height="20px"/>
			<div>You should not see any selectall box in the list header</div>
			<div height="20px"/>
			<listbox multiple="true" checkmark="true" mold="paging" pageSize="5">
				<custom-attributes org.zkoss.zul.listbox.rod="true"/>
				<listhead>
					<listheader label="Name1"/>
					<listheader label="Address"/>
				</listhead>
				<zk forEach="1,2,3,4,5,6,7,8,9">
					<listitem>
						<listcell label="Name \${each}"></listcell>
						<listcell label="Address \${each}"></listcell>
					</listitem>
				</zk>
			</listbox>
			<listbox multiple="true" checkmark="true" mold="paging" pageSize="10">
				<custom-attributes org.zkoss.zul.listbox.rod="true"/>
				<listhead>
					<listheader label="Name2"/>
					<listheader label="Address2"/>
				</listhead>
				<zk forEach="1,2,3,4,5,6,7,8,9">
					<listitem>
						<listcell label="Name \${each}"></listcell>
						<listcell label="Address \${each}"></listcell>
					</listitem>
				</zk>
			</listbox>
		</zk>`,
	);
	await expect(
		page.locator("zk=.z-listheader:contains(Name1) .z-listheader-img"),
		"should not see any selectall box in the list header",
	).toHaveCount(0);
	await expect(
		page.locator("zk=.z-listheader:contains(Name2) .z-listheader-img"),
		"should not see any selectall box in the list header",
	).toHaveCount(0);
});
