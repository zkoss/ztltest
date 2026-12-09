import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_1980Test.scala.
test("B70-ZK-1980", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				<div>type '123' in first textbox and then click 'toolbarbutton', the label should show 123</div>
				<textbox id="txt" />
				<toolbarbutton label="toolbarbutton" draggable="true"
					width="100px">
					<attribute name="onClick">
						result.setValue(txt.getValue());
					</attribute>
				</toolbarbutton>
				<label id="result" />
			</div>
		</zk>`,
	);
	await page.locator("zk=.z-textbox").pressSequentially("123");
	await page.locator("zk=.z-toolbarbutton").click();
	await expect(page.locator("zk=.z-label:contains(123)").first(), "the label should show 123").toBeAttached();
});
