import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3035367Test.scala.
test("B50-3035367", async ({ page }) => {
	await runZTL(
		`<window title="Test Case: Updating list model of not yet rendered listbox" border="normal" width="500px" height="400px">
			<tabbox height="100%" >
				<tabs>
					<tab id="t1" label="Visible (selected) Tab" selected="true"></tab>
					<tab id="t2" label="Not visible (selected) by default" selected="false"></tab>
					<tab id="t3" label="Not visible (selected) by default" selected="false"></tab>
				</tabs>
				<tabpanels>
					<tabpanel>
						<button label="update list model of listbox on second tab panel" onClick='listbox1.setModel(new ListModelList(Collections.singletonList("element")));' />
						<button label="update list model of grid on third tab panel" onClick='grid1.setModel(new ListModelList(Collections.singletonList("element")));' />
					</tabpanel>
					<tabpanel>
						<listbox id="listbox1" vflex="true" > <!-- if height="100%" or vflex="true": script error if button is pressed -->
							<listhead>
								<listheader label="Listbox" />
							</listhead>
						</listbox>
					</tabpanel>
					<tabpanel>
						<grid id="grid1" vflex="true" > <!-- if height="100%" or vflex="true": script error if button is pressed -->
							<columns>
								<column label="Grid" />
							</columns>
							<rows/>
						</grid>
					</tabpanel>
				</tabpanels>
			</tabbox>
		</window>`,
	);
	await page.locator('zk=@button[label="update list model of listbox on second tab panel"]').click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
	await page.locator("zk=$t2").click();
	await expect(page.locator("zk=@listcell")).toHaveText("element"); // the click's change has arrived
	await expect(page.locator("zk=@listheader")).toHaveText("Listbox");
	await expect(page.locator("zk=@listcell")).toHaveText("element");
	await page.locator("zk=.z-tabbox-left-scroll").nth(0).click();
	await page.locator("zk=$t1").click();
	await page.locator("zk=@button:contains(grid)").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
	await page.locator("zk=.z-tabbox-right-scroll").nth(0).click();
	await page.locator("zk=.z-tabbox-right-scroll").nth(0).click();
	await page.locator("zk=$t3").click();
	await expect(page.locator("zk=@label")).toHaveText("element"); // the click's change has arrived
	await expect(page.locator("zk=@column")).toHaveText("Grid");
	await expect(page.locator("zk=@label")).toHaveText("element");
});
