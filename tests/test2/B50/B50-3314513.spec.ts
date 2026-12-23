import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3314513Test.scala.
test("B50-3314513", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Type "abc" in the following 4 dateboxes. All four should show errors.</li>
				</ol>
			]]></html>
			<label id="outer" value="outer" />
			<div></div>
			<label id="lb1" value="en_US: " />
			<datebox id="dbx1" locale="en_US" />
			<separator />
			<label value="zh_TW: " />
			<datebox id="dbx2" locale="zh_TW" />
			<separator />
			<label value="de_DE: " />
			<datebox id="dbx3" locale="de_DE" />
			<separator />
			<label value="fr_FR: " />
			<datebox id="dbx4" locale="fr_FR" />
		</zk>`,
	);
	for (const id of ["dbx1", "dbx2", "dbx3", "dbx4"]) {
		const real = page.locator(`zk=$${id}`).locator("zkn=real"); // its input
		await real.click();
		await real.fill("abc");
		await blurField(real);
	}
	await page.locator("zk=$outer").click();
	await expect(page.locator("zk=.z-errorbox"), "all four datebox should show error").toHaveCount(4);
});
