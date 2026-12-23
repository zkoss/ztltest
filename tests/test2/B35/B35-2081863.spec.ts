import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2081863Test.scala.
test("B35-2081863", async ({ page }) => {
	await runZTL(
		`<window id="win1" title="ztl" >
			After the page loaded, if you don't see any popup or alert , this bug fixed
			<hbox spacing="0" width="150px">
				<tabbox id="Tab1" onSelect="refresh()" width="780px">
					<tabs>
						<tab label="Tp1" />
						<tab label="Tp2" />
						<tab label="Exit" />
					</tabs>
					<tabpanels>

						<tabpanel id="tp1">
						</tabpanel>

						<tabpanel id="tp2">
						</tabpanel>

						<tabpanel id="exit">
						</tabpanel>
					</tabpanels>
				</tabbox>
			</hbox>
			<zscript>

				public void refresh() {

					if (Tab1.getSelectedPanel().getId().equals("tp1"))
					{
						alert("tp1");
					}
					if (Tab1.getSelectedPanel().getId().equals("tp2"))
					{
						alert("tp2");
					}
					if (Tab1.getSelectedPanel().getId().equals("exit"))
					{
						alert("exit");
					}
				}
			</zscript>
		</window>`,
	);
	await expect(page.locator('zk=@window:not(@window[title="ztl"])')).toHaveCount(0);
	await expect(page.locator("zk=.z-popup")).toHaveCount(0);
});
