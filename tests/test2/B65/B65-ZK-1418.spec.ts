import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1418Test.scala.
test("B65-ZK-1418", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				import org.zkoss.zul.ListModelList;
				String[] userNamesA = { "Tony", "Ryan", "SELECT ME", "Wing", "Sam" };
				ListModelList modelA = new ListModelList(userNamesA);
				String[] userNamesB = { "Peter", "Paul" };
				ListModelList modelB = new ListModelList(userNamesB);
				void b1Click() {
					sel1.setModel(modelB);
					modelB.addToSelection(modelB.getElementAt(1));
				}
			]]></zscript>
			<label multiline="true">
				1. Select "SELECT ME" in the selectbox.
				2. Click "Change Model" button, if you see a error messagebox, it is a bug.
			</label>
			<selectbox id="sel1" model="\${modelA}">
				<template name="modelA">Name is \${ each }</template>
			</selectbox>
			<button label="Change Model" onClick="b1Click()"/>
		</zk>`,
	);
	const select = page.locator("zk=select");
	await select.selectOption({ label: "SELECT ME" });
	await page.locator("zk=@button").click();
	await expect(select).toContainText("Paul"); // the click's change has arrived

	await expect(page.locator("zk=.z-errorbox"), "error messagebox should not show").toHaveCount(0);
});
