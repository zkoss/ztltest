import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3152754Test.scala.
test("B50-3152754", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click on Show + Invalidate, if Div Content is not shown it is a bug.</li>
					<li>Click on Hide + Invalidate and then Show + Invalidate, if Div Content is not shown it is a bug.</li>
				</ol>
			]]></html>
			<div id="inc" visible="false">
				<window border="normal">
					<label value="Div Content" />
				</window>
			</div>
			<div>
				<button label="Show + Invalidate" onClick='inc.visible = true; inc.invalidate();' />
				<button label="Hide + Invalidate" onClick='inc.visible = false; inc.invalidate();' />
			</div>
		</zk>`,
	);
	const inc = page.locator("zk=$inc");
	const show = page.locator("zk=@button:eq(0)"); // "Show + Invalidate"
	await expect(inc).toBeHidden();
	await show.click();
	await expect(inc).toBeVisible();
	await page.locator("zk=@button:eq(1)").click(); // "Hide + Invalidate"
	await expect(inc).toBeHidden();
	await show.click();
	await expect(inc).toBeVisible();
});
