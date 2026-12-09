import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1505Test.scala.
test("B65-ZK-1505", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
                      Click "Access page" button, should see Progressing bar showed.
                    </label>
			<div>
				<button id="btn" label="Access page" onClick="Thread.sleep(10000L);"/>
			</div>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await expect(page.locator("zk=.z-loading")).toHaveCount(1);
});
