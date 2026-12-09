import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_419Test.scala.
test("B50-ZK-419", async ({ page }) => {
	await runZTL(
		`<zk>
			<window title="new page title" border="normal">
				1. Please click the "add" button 3~5 times to see if the "new" tab is added one by one, the bug is fixed.
				<separator/>
				2. Click the "invalidate" button, the result is the same as before.

				<tabbox mold="accordion" id="tabBoxAdd">
					<tabs id="tabsAdd"></tabs>
					<tabpanels id="tabpanelsAdd"></tabpanels>
				</tabbox>
				<button id="btn1" label="add" onClick='add()'></button>
				<zscript><![CDATA[
					void add() {
						Tab tab = new Tab("new");
						tabsAdd.appendChild(tab);
						Tabpanel tabpanel = new Tabpanel();
						tabpanelsAdd.appendChild(tabpanel);
					}
				]]></zscript>
				<button id="btn2" label="invalidate" onClick="tabBoxAdd.invalidate()"/>
			</window>
		</zk>`,
	);
	const btn1 = page.locator("zk=$btn1");
	const btn2 = page.locator("zk=$btn2");
	const max = 5;

	for (let i = 1; i <= max; i++) {
		await btn1.click();
		await expect(
			page.locator("zk=@tabpanel"),
			"new tab should added one by one while click add button",
		).toHaveCount(i);
	}
	await btn2.click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=@tabpanel"), "should keep the same after click invalidate button").toHaveCount(max);
});
