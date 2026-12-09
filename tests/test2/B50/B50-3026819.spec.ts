import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3026819Test.scala.
test("B50-3026819", async ({ page }) => {
	await runZTL(
		`<zk>
			<html>
				<![CDATA[
				<ol>
					<li>Click tab to navigator each textbox</li>
					<li>Check it will skip second textbox</li>
				</ol>
				]]>
			</html>
			<div>
				<textbox id="txt1" value="tabindex1" />
				<textbox id="txt2" value="tabindex-1" tabindex="-1" />
				<textbox id="txt3" value="tabindex2" />
			</div>
		</zk>`,
	);
	const txt1 = page.locator("zk=$txt1");
	await txt1.focus();
	await txt1.press("Tab");
	await expect(page.locator("zk=$txt3")).not.toHaveCSS("box-shadow", "");
});
