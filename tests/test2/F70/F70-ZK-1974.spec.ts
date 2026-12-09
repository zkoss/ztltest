import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F70/F70_ZK_1974Test.scala.
test("F70-ZK-1974", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				1. for each rod or in accordion mold tabbox, all heights of
				tabpanels should be same
			</div>
			<div>
				2. click 'add', then the height of 4th tabpanel should not be
				same as other's height
			</div>
			<hbox>
				<window title="rod" border="normal" height="400px">
					<tabbox id="rod" maximalHeight="true" width="300px">
						<tabs id="tabs0">
							<tab label="Tab1" />
							<tab label="Tab2" />
							<tab label="Tab3" />
						</tabs>
						<tabpanels id="pnls0">
							<tabpanel>
								<div>Tabpanel Content 1</div>
								<div>Tabpanel Content 1</div>
								<div>Tabpanel Content 1</div>
							</tabpanel>
							<tabpanel>
								<div>Tabpanel Content 2</div>
								<div>Tabpanel Content 2</div>
							</tabpanel>
							<tabpanel>
								<div>Tabpanel Content 3</div>
								<div>Tabpanel Content 3</div>
								<div>Tabpanel Content 3</div>
								<div>Tabpanel Content 3</div>
							</tabpanel>
						</tabpanels>
					</tabbox>
					<button label="add tab and tabpanel">
						<attribute name="onClick"><![CDATA[
							Tab tab = new Tab("Tab4");
							tab.setParent(tabs0);
							Tabpanel tp = new Tabpanel();
							tp.setHeight("600");

							for (int i = 0; i < 6; i++) {
								Div d = new Div();
								d.appendChild(new Label("Tabpanel Content 4"));
								tp.appendChild(d);
							}
							tp.setParent(pnls0);
						]]></attribute>
					</button>

				</window>
				<window title="accordion" border="normal" height="400px">
					<tabbox maximalHeight="true" mold="accordion"
						width="300px">
						<tabs>
							<tab label="Tab1" />
							<tab label="Tab2" />
							<tab label="Tab3" />
						</tabs>
						<tabpanels>
							<tabpanel>
								<div>Tabpanel Content 1</div>
								<div>Tabpanel Content 1</div>
								<div>Tabpanel Content 1</div>
							</tabpanel>
							<tabpanel>
								<div>Tabpanel Content 2</div>
								<div>Tabpanel Content 2</div>
							</tabpanel>
							<tabpanel>
								<div>Tabpanel Content 3</div>
								<div>Tabpanel Content 3</div>
								<div>Tabpanel Content 3</div>
								<div>Tabpanel Content 3</div>
								<div>Tabpanel Content 3</div>
								<div>Tabpanel Content 3</div>
							</tabpanel>
						</tabpanels>
					</tabbox>
				</window>
				<window title="non rod" border="normal" height="400px">
					<tabbox width="300px">
						<tabs>
							<tab label="Tab1" />
							<tab label="Tab2" />
							<tab label="Tab3" />
						</tabs>
						<tabpanels>
							<tabpanel>
								<div>Tabpanel Content 1</div>
								<div>Tabpanel Content 1</div>
								<div>Tabpanel Content 1</div>
							</tabpanel>
							<tabpanel>
								<div>Tabpanel Content 2</div>
								<div>Tabpanel Content 2</div>
							</tabpanel>
							<tabpanel>
								<div>Tabpanel Content 3</div>
								<div>Tabpanel Content 3</div>
								<div>Tabpanel Content 3</div>
								<div>Tabpanel Content 3</div>
								<div>Tabpanel Content 3</div>
								<div>Tabpanel Content 3</div>
							</tabpanel>
						</tabpanels>
					</tabbox>
				</window>
			</hbox>
		</zk>`,
	);
	for (let index = 0; index <= 1; index++) {
		const tb = page.locator("zk=.z-tabbox").nth(index);
		await tb.locator("zk=.z-tab").nth(0).click();
		// all(), as measure would wait for a match that may never come; a missing one measures 0
		const contents = await tb.locator("zk=.z-tabpanel-content").all();
		const tph = contents[0] ? await measure(contents[0], "height") : 0;
		for (let tabIndex = 1; tabIndex <= 2; tabIndex++) {
			await tb.locator("zk=.z-tab").nth(tabIndex).click();
			await waitResponse(); // the check below must see the reply and the end of the accordion's slide
			await expect(
				contents[tabIndex] ? measure(contents[tabIndex], "height") : 0,
				"all heights of tabpanels should be same",
			).toBe(tph);
		}
	}
	const tb = page.locator("zk=.z-tabbox").nth(0);
	const h = await measure(tb.locator("zk=.z-tabpanel").nth(2), "height");
	await page.locator("zk=.z-button").click();
	await tb.locator("zk=.z-tab").nth(3).click();
	await waitResponse(); // the check below must see the reply
	await expect(
		measure(tb.locator("zk=.z-tabpanel").nth(3), "height"),
		"the height of 4th tabpanel should not be same as other's height",
	).not.toBe(h);
});
