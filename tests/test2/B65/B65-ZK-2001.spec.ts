import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_2001Test.scala.
test("B65-ZK-2001", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>click chosenbox, then the listitem should not be selected</div>
			<listbox width="500px">
				<listhead>
					<listheader label="col" />
					<listheader label="col" />
					<listheader label="col" />
				</listhead>
				<listitem forEach="1,2">
					<listcell label="Item \${each}" />
					<listcell>
						<textbox />
					</listcell>
					<listcell>
						<chosenbox width="100px" />
					</listcell>
				</listitem>
			</listbox>
		</zk>`,
	);
	await page.locator("zk=.z-chosenbox").first().click(); // Item 1's chosenbox
	await waitResponse(); // the check below must see any select the click sends

	await expect(page.locator("zk=.z-listitem-selected"), "the listitem should not be selected").toHaveCount(0);
});
