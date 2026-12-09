import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1349Test.scala.
test("B65-ZK-1349", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
                      1. Click "show" button.
    				  2. Should see a blue background cell.
                    </label>
			<grid width="60ex">
				<columns>
					<column label="Arabic numeral"/>
					<column id="col2" label="Capital letter" visible="false"/>
					<column label="Roman numeral"/>
				</columns>
				<rows>
					<row>
						<cell>
							<label value="1"/>
						</cell>
						<cell style="white-space: nowrap; background-color: cyan;">
							<label value="A"/>
						</cell>
						<cell>
							<label value="I"/>
						</cell>
					</row>
				</rows>
			</grid>
			<button label="show" onClick="col2.setVisible(true)"/>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=$col2")).toBeVisible(); // the click's change has arrived
	await expect(page.locator("zk=.z-cell:contains(A)"), "Should see a blue background cell.").toHaveCSS(
		"background-color",
		"rgb(0, 255, 255)", // cyan
	);
});
