import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3303684Test.scala.
test("B50-3303684", async ({ page }) => {
	await runZTL(
		`<zk>
			<panel id="pa" sizable="true" width="500px" height="500px"
				movable="true" border="rounded+" floatable="true">
				<panelchildren>
					<html><![CDATA[
						<ol>
							<li>You should be able to reduce the height of the Panel. If not, it is a bug.</li>
						</ol>
					]]></html>
				</panelchildren>
			</panel>
		</zk>`,
	);
	const pa = page.locator("zk=$pa");
	const h1 = await measure(pa, "outerHeight");
	await page.locator("zk=.z-panel").dragTo(page.locator("zk=.z-panelchildren"), {
		sourcePosition: { x: 250, y: 0 },
		targetPosition: { x: 250, y: 380 },
	});
	await expect
		.poll(async () => h1 - (await measure(pa, "outerHeight")), {
			message: `the old height is (${h1}), the new height should smaller then (${h1 - 100})`,
		})
		.toBeGreaterThan(100);
});
