import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1295Test.scala.
test("B65-ZK-1295", async ({ page }) => {
	await runZTL(
		`<zk>
			<html>
				Testing Instructions:
				<ul>
					<li>Click on button 'b2'</li>
				</ul>

				Expected Results:
				<ul>
					<li>Button 'b1' should now be focused.</li>
				</ul>
			</html>
			<button id='b1' label="b1" disabled="true" />
			<button id='b2' label="b2" onClick='b1.setDisabled(false); b1.focus();' />
		</zk>`,
	);
	await page.locator("zk=$b2").click();
	await expect(page.locator("zk=.z-button:eq(0)"), "Button 'b1' should now be focused.").not.toHaveCSS(
		"box-shadow",
		"",
	);
});
