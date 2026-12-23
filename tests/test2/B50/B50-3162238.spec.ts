import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3162238Test.scala.
test("B50-3162238", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click on Show Null, the included content should disappear,
						otherwise it is a bug.</li>
				</ol>
			]]></html>
			<include id="inc" src="/test2/B50-3162238-inc.zul" />
			<button id="btn" label="Show Null" onClick='inc.src = null' />
		</zk>`,
	);
	const win = page.locator("zk=.z-window-embedded");
	await expect(win, "embedded window should exist before button clicked").toHaveCount(1);
	await page.locator("zk=$btn").click();
	await expect(win, "embedded window should not exist after button clicked").toHaveCount(0);
});
