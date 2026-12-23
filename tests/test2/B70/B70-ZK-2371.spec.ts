import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2371Test.scala.
test("B70-ZK-2371", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<window mode="modal" closable="true">
			<grid>
				<rows>
					<row>
						<vbox height="1800px">
							<textbox width="400px" id="tb1Id" value="Please scroll down and click the Validate button"/>
						</vbox>
					</row>
					<row>
						<textbox id="tb2Id" width="400px" constraint="no empty" />
					</row>
					<row>
						<separator/>
					</row>
					<row>
						<button label="Validate" width="150px" onClick="tb1Id.value = tb2Id.getValue()"/>
					</row>
				</rows>
			</grid>
		</window>`,
	);
	const button = page.locator("zk=@button");
	await button.scrollIntoViewIfNeeded();
	await button.click();
	await expect(page.locator("zk=@errorbox"), "it should show error box.").toBeVisible();
});
