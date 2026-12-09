import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1803Test.scala.
test("B65-ZK-1803", async ({ page }) => {
	await runZTL(
		`<zk>
			<div id="div">
				<label>Press enter in the textbox should not see any JS error </label>
				<separator />
				<textbox value="Jerry" width="150px" id="test" onOK="test.visible=false; div.invalidate();"/>
			</div>
		</zk>`,
	);
	const textbox = page.locator("zk=.z-textbox");
	await textbox.press("Enter");
	await expect(textbox).toBeHidden(); // the key's change has arrived
	await expect(page.locator("zk=.z-error"), "should see no javascript error").toHaveCount(0);
});
