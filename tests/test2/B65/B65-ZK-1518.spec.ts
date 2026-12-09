import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1518Test.scala.
test("B65-ZK-1518", async ({ page }) => {
	await runZTL(
		`<zk>
			Should not see any error message showed.
			<decimalbox id="dbx" />
			<zscript><![CDATA[
				dbx.setLocale(java.util.Locale.GERMAN);
				dbx.setFormat("#,##0.0###");
				dbx.setValue(new java.math.BigDecimal(123456.1234));
			]]></zscript>
		</zk>`,
	);
	await expect(page.locator("zk=.z-errorbox"), "should not see any error message.").toHaveCount(0);
});
