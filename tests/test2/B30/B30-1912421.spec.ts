import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1912421Test.scala.
test("B30-1912421", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>1.Click the button</n:p>
			<n:p>2.Overlapped window shall NOT disappears</n:p>
			<window id="win" title="I am here" border="normal" width="200px" mode="overlapped">
				never gone
				<button label="Please Click Me" onClick='win.invalidate()'/>
			</window>
		</zk>`,
	);
	const win = page.locator("zk=$win");
	await expect(win).toBeVisible();
	await page.locator("zk=@button").click();
	await waitResponse(); // the check below must see the redrawn window
	await expect(win).toBeVisible();
});
