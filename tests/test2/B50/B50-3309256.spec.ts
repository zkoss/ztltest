import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3309256Test.scala.
test("B50-3309256", async ({ page }) => {
	await runZTL(
		`<zk>
			If the text of the input element contains single quote ('), that is a bug.
			<datebox id="dbx" format="long" locale="zh_TW" width="140px" onCreate="self.value = new Date()"/>
			<timebox id="tbx" format="long" locale="zh_TW" width="140px" onCreate="self.value = new Date()"/>
		</zk>`,
	);
	const dbxInp = page.locator("zk=$dbx").locator("zkn=real"); // the Datebox's input
	const tbxInp = page.locator("zk=$tbx").locator("zkn=real"); // the Timebox's input
	await expect(dbxInp, "the text of the input element should be ready (length >= 8").not.toHaveValue("");
	await expect(tbxInp, "the text of the input element should be ready (length >= 8").not.toHaveValue("");
	await expect(dbxInp, "If the text of the input element should not contains single quote (')").not.toHaveValue(/'/);
	await expect(tbxInp, "If the text of the input element should not contains single quote (')").not.toHaveValue(/'/);
});
