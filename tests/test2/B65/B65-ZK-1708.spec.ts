import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1708Test.scala.
test("B65-ZK-1708", async ({ page }) => {
	await runZTL(
		`<zk>
			<window hflex="1" vflex="1" border="normal" title="window">
				Click "append" button, should see notification showed.
				<button label="append" onClick="append()">
					<attribute name="onClick"><![CDATA[
						include2.setSrc("/test2/B65-ZK-1708_1.zul?a=b");
					]]></attribute>
				</button>
				<include id="include2" hflex="1" vflex="1" src="" />
			</window>
		</zk>`,
	);
	await page.locator("zk=.z-button").click();
	await expect(page.locator("zk=.z-notification"), "should see notification showed.").toHaveCount(1);
});
