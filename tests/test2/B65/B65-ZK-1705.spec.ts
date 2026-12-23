import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1705Test.scala.
test("B65-ZK-1705", async ({ page }) => {
	await runZTL(
		`<vbox>
			<zscript><![CDATA[
				String[] data = new String[3];
				data[0] = "c3";
				data[1] = "a1";
				data[2] = "b2";
				ListModelList listModel = new ListModelList(data);
			]]>
			</zscript>

			<div>Sort the list by clicking either of the buttons. No NullPointerException should appear</div>
			<button label="Sort Values (asc)" onClick="listModel.sort(null, true)" />
			<button label="Sort Values (desc)" onClick="listModel.sort(Collections.reverseOrder(), false)" />

			<listbox id="grid" model="\${listModel}">
				<template name="model">
					<listitem>
						<listcell>
							<label value="\${each}" />
						</listcell>
					</listitem>
				</template>
			</listbox>
		</vbox>`,
	);
	const items = page.locator("zk=@listitem");
	await page.locator("zk=.z-button:contains(asc)").click();
	await expect(items).toHaveText(["a1", "b2", "c3"]); // the click's change has arrived
	await expect(page.locator("zk=.z-window-modal"), "no exception").toHaveCount(0);

	await page.locator("zk=.z-button:contains(desc)").click();
	await expect(items).toHaveText(["c3", "b2", "a1"]); // the click's change has arrived
	await expect(page.locator("zk=.z-window-modal"), "no exception").toHaveCount(0);
});
