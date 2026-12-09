import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2988187Test.scala.
test("B50-2988187", async ({ page }) => {
	await runZTL(
		`<zk>
			<tabbox>
				<tabs>
					<tab label="tab1"/>
				</tabs>
				<tabpanels>
					<tabpanel>
						<button id="btn" label="click me" popup="pp"/>
						<popup id="pp" width="300px">
							Here is a Popup.
						</popup>
					</tabpanel>
				</tabpanels>
			</tabbox>
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	await expect(page.locator("zk=$pp")).toBeVisible();
});
