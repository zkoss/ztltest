import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1596Test.scala.
test("B60-ZK-1596", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="native">
			<label multiline="true">
		1. Click "Invalidate" button.
		2. If you see JS error showed, it is a bug.
	</label>
			<button id="btn" label="Invalidate" onClick="cave.invalidate()" />
			<div id="cave">
				<n:div>
					<window title="Root" border="normal">
						<n:div>
							<window title="Nest inside native" border="normal" />
						</n:div>
					</window>
				</n:div>
			</div>
		</zk>`,
	);
	await page.locator("zk=.z-button:contains(Invalidate)").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error"), "should see no javascript error").toHaveCount(0);
});
