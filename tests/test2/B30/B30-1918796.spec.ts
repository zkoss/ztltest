import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1918796Test.scala.
test("B30-1918796", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>Grid header should disappear in this case.</n:p>
			<window width="250px">
				<groupbox visible="false" id="gpb">
					<caption label="caption"/>
					<grid>
						<columns>
							<column/>
						</columns>
						<rows>
							<row>Test:</row>
						</rows>
					</grid>
				</groupbox>
				<button label="Show Hide 2nd groupbox" onClick="gpb.setVisible(!gpb.isVisible())"/>
			</window>
		</zk>`,
	);
	await expect(page.locator("zk=@grid"), "grid should not be visible").toBeHidden();
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=@grid"), "grid should be visible").toBeVisible();
});
