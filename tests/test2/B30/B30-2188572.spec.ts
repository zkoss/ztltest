import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2188572Test.scala.
test("B30-2188572", async ({ page }) => {
	await runZTL(
		`<zk>
			There shall be two listbox (side-by-side)
			The first listbox has two items, and the second has three items.
			<hbox>
				<zscript>
					classes = new String[] {"College", "Graduate"};
					grades = new Object[] {
						new String[] {"Best", "Better"}, new String[] {"A++", "A+", "A"}
					};
				</zscript>

				<listbox width="200px" forEach="\${classes}" >
					<listhead>
						<listheader label="\${each}: \${forEachStatus.index}"/>
					</listhead>
					<listitem label="\${forEachStatus.previous.current}: \${each}"
						forEach="\${grades[forEachStatus.index]}"/>
				</listbox>
			</hbox>
		</zk>`,
	);
	await expect(page.locator("zk=.z-listbox:eq(0) .z-listheader")).toHaveText("College: 0");
	await expect(page.locator("zk=.z-listbox:eq(0) .z-listcell:eq(0)")).toHaveText("College: Best");
	await expect(page.locator("zk=.z-listbox:eq(0) .z-listcell:eq(1)")).toHaveText("College: Better");
	await expect(page.locator("zk=.z-listbox:eq(0) .z-listcell:eq(2)")).toHaveCount(0);
	await expect(page.locator("zk=.z-listbox:eq(0) .z-listcell")).toHaveCount(2);
	await expect(page.locator("zk=.z-listbox:eq(1) .z-listheader")).toHaveText("Graduate: 1");
	await expect(page.locator("zk=.z-listbox:eq(1) .z-listcell:eq(0)")).toHaveText("Graduate: A++");
	await expect(page.locator("zk=.z-listbox:eq(1) .z-listcell:eq(1)")).toHaveText("Graduate: A+");
	await expect(page.locator("zk=.z-listbox:eq(1) .z-listcell:eq(2)")).toHaveText("Graduate: A");
	await expect(page.locator("zk=.z-listbox:eq(1) .z-listcell:eq(3)")).toHaveCount(0);
	await expect(page.locator("zk=.z-listbox:eq(1) .z-listcell")).toHaveCount(3);
});
