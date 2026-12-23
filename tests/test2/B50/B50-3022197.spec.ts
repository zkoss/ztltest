import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3022197Test.scala.
test("B50-3022197", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ul>
					<li>click "set selected"</li>
					<li>select "B" tab</li>
					<li>"BB" tab shall be selected</li>
				</ul>
			]]></html>
			<button label="set selected" onClick="tabB.selected = true;" />
			<tabbox>
				<tabs>
					<tab label="A" />
					<tab label="B" id="b" />
				</tabs>
				<tabpanels>
					<tabpanel>A</tabpanel>
					<tabpanel>
						<tabbox>
							<tabs>
								<tab label="BA" />
								<tab label="BB" id="tabB"/>
							</tabs>
							<tabpanels>
								<tabpanel>BA</tabpanel>
								<tabpanel>BB</tabpanel>
							</tabpanels>
						</tabbox>
					</tabpanel>
				</tabpanels>
			</tabbox>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await page.locator("zk=$b").click();
	await expect(page.locator("zk=.z-tab-selected:eq(1)")).toHaveText("BB"); // the inner tabbox's selected tab
});
