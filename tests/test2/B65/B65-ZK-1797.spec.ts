import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1797Test.scala.
test("B65-ZK-1797", async ({ page }) => {
	await runZTL(
		`<zk>
			<div id="mainDiv">
				<listbox>
					<attribute name="onSelect"><![CDATA[
						mainDiv.getChildren().clear();
						mainDiv.getTemplate("tmp").create(mainDiv, null, null, null);
						mainDiv.invalidate();
					]]></attribute>
					<listitem label="click me should not see any JS error"/>
				</listbox>
				<template name="tmp">
					<window >
						<popup>
							<button label="PopUpbutton"></button>
						</popup>
					</window>
				</template>
			</div>
		</zk>`,
	);
	await page.locator("zk=.z-div").click();
	await expect(page.locator("zk=@listbox")).toHaveCount(0); // the click's change has arrived
	await expect(page.locator("zk=.z-error"), "should see no javascript error").toHaveCount(0);
});
