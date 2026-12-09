import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1604Test.scala.
test("B65-ZK-1604", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
		1.click "setOld" button, you should not see with any js error. 
	</label>
			<zscript><![CDATA[
				ListModelList model = new ListModelList();
				model.add("A");
				model.add("B");
				model.add("C");

				void setModelOld(){
					ListModelList model = lb.getModel();
					lb.setModel(model);
				}
			]]></zscript>
			<button label="setOld" onClick="setModelOld()"/>
			<borderlayout width="300px" height="300px">
				<center>
					<columnlayout vflex="1">
						<columnchildren hflex="1">
							<listbox id="lb" model="\${model}" hflex="1">
								<template name="model">
									<listitem label="\${each}"/>
								</template>
							</listbox>
						</columnchildren>
					</columnlayout>
				</center>
			</borderlayout>
		</zk>`,
	);
	await page.locator("zk=.z-button:contains(setOld)").click();
	await waitResponse(); // the check below must see the reply

	await expect(page.locator("zk=.z-error"), "should see no javascript error").toHaveCount(0);
});
