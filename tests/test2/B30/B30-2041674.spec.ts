import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2041674Test.scala.
test("B30-2041674", async ({ page }) => {
	await runZTL(
		`<zk
			xmlns="http://www.zkoss.org/2005/zul"
			xmlns:h="http://www.w3.org/1999/xhtml">
			<window>
				<div>Hover mouse over disabled item, popup menu disappears(This is wrong.)</div>

				<menubar autodrop="true">
					<menu label="Popup Menu">
						<menupopup>
							<menuitem
								label="Hover mouse here..."
								href="http://www.zkoss.org"
								disabled="true" />
							<menuitem
								label="OK Here"
								href="http://www.zkoss.org" />
						</menupopup>
					</menu>
				</menubar>
			</window>
		</zk>`,
	);
	await page.locator("zk=.z-menu").locator("zkn=a").hover(); // its link
	await page.locator("zk=.z-menuitem:eq(0)").hover(); // "Hover mouse here...", disabled
	await expect(page.locator("zk=.z-menupopup")).toBeVisible();
});
