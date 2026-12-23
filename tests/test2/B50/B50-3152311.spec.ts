import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3152311Test.scala.
test("B50-3152311", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>If you see the datebox, the bug has been fixed.</li>
				</ol>
			]]></html>
			<datebox constraint="between 20071225 and 20071203"/>
		</zk>`,
	);
	await expect(page.locator("zk=@datebox")).toHaveCount(1);
	await expect(page.locator("zk=@datebox")).toBeVisible();
});
