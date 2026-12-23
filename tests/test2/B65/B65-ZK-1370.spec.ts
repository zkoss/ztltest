import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1370Test.scala.
test("B65-ZK-1370", async ({ page }) => {
	await runZTL(
		`<zk>
			Click "Test" button, should not see error message box.<separator/>
			<datebox id="dbx"/>
			<button label="Test" onClick='dbx.setDisplayedTimeZones("GMT+12");'>
				<attribute name="onClick"><![CDATA[
					dbx.setDisplayedTimeZones("GMT+12");
					dbx.setDisplayedTimeZones(Collections.emptyList());
				]]></attribute>
			</button>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=.z-popup-cl"), "should not see error message box.").toBeHidden();
});
