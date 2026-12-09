import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1553937Test.scala.
test("B30-1553937", async ({ page }) => {
	await runZTL(
		`<zk>
			listbox's horizontal scrollbar causes side effects
			<separator />
			<hbox width="300px">
				<listbox id="list" width="200px" height="200px" sizedByContent="true">
					<listitem>
						<listcell style="white-space: nowrap;"
							label="xxxx x xxxxxxxxxxx xxxxxxxxxxxxxxxxxxxxxx
							xxxxxxxxx xxxxxxxxxxxxxxxxxx xxxxxxxxxxxxxxxxxxxx
							xxxxxxxxxxxxxxxxx" />
					</listitem>
				</listbox>
				<label value="Hi" style="font-size: 16px; font-weight: bold" />
			</hbox>
		</zk>`,
	);
	const list = page.locator("zk=$list");
	const cell = list.locator("xpath=.."); // the Hbox's cell that holds it
	await expect(prop(cell, "offsetWidth")).toBe(200);
});
