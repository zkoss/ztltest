import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2989808Test.scala.
test("B50-2989808", async ({ page }) => {
	await runZTL(
		`<zk>
			<decimalbox id="d1" format="#####.0##%" value="123.456"/>
			<decimalbox id="d2" format="##0.##%" value="123"/>
			<decimalbox id="d3" width="150px" format="R ##,###,###,###.00%" value="123456"/>
			<decimalbox id="d4" width="150px" format="#,###,###.00%" value="123456"/>
		</zk>`,
	);
	const d1 = page.locator("zk=$d1");
	const d2 = page.locator("zk=$d2");
	const d3 = page.locator("zk=$d3");
	const d4 = page.locator("zk=$d4");
	await expect(d1).toHaveValue("12345.6%");
	await expect(d2).toHaveValue("12300%");
	await expect(d3).toHaveValue("R 12,345,600.00%");
	await expect(d4).toHaveValue("12,345,600.00%");
	await d1.focus();
	await blurField(d1);
	await expect(d1).toHaveValue("12345.6%");
	await d2.focus();
	await blurField(d2);
	await expect(d2).toHaveValue("12300%");
	await d3.focus();
	await blurField(d3);
	await expect(d3).toHaveValue("R 12,345,600.00%");
	await d4.focus();
	await blurField(d4);
	await expect(d4).toHaveValue("12,345,600.00%");
});
