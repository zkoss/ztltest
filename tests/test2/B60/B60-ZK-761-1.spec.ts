import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_761_1Test.scala.
test("B60-ZK-761-1", async ({ page }) => {
	await runZTL(
		`<window>
			Please click the reset button, and then you should not see any exception dialog.
			<zscript>
				org.zkoss.zul.ListModelList model = new org.zkoss.zul.ListModelList();
				model.add("A");
				model.add("B");
				model.add("C");
				model.add("D");
			</zscript>
			<grid id="grid" width="300px" model="\${model}">
				<template name="model">
					<row>
						<label value="\${each}" />
					</row>
				</template>
			</grid>
			<button id="btnOne" label="reset" onClick="grid.setModel(model)"/>
		</window>`,
	);
	await page.locator("zk=$btnOne").click();
	await waitResponse(); // the checks below must see the reply
	await expect(page.locator("zk=.z-row:contains(D)"), "The grid should rendered (not exception page)").toHaveCount(1);
	await expect(page.locator("zk=.z-window-modal"), "Should no exception alert window").toHaveCount(0);
});
