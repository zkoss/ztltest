import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2911379Test.scala.
test("B50-2911379", async ({ page }) => {
	await runZTL(
		`<zk>
			You should see each label is the same as that of input element.
			<vbox>
				<hbox>
					<doublebox id="percent" format="0.00%;(0.00%)" width="200px"/> = 99.00%
				</hbox>
				<hbox>
					<doublebox id="value" format="#,##0.##;(#,##0.##)" width="200px"/> = (200,000)
				</hbox>
				<hbox>
					<doublebox id="value2" format="#,##0.00;($#,##0.00)" width="200px"/> = ($200,000.00)
				</hbox>
				<hbox>
					<decimalbox id="decimal" format="##0.00;(#,##0.00)" width="200px"/> = (1,234,567,890.00)
				</hbox>
			</vbox>

			<zscript>
				decimal.value = new java.math.BigDecimal(-1234567890.0);
			</zscript>
			<zscript>
				percent.value = 0.99;
				value.value = -200000;
				percent2.value = 0.99;
				value2.value = -200000;
			</zscript>

		</zk>`,
	);
	await expect(page.locator("zk=$percent")).toHaveValue("99.00%");
	await expect(page.locator("zk=$value")).toHaveValue("(200,000)");
	await expect(page.locator("zk=$value2")).toHaveValue("($200,000.00)");
	await expect(page.locator("zk=$decimal")).toHaveValue("(1,234,567,890.00)");
});
