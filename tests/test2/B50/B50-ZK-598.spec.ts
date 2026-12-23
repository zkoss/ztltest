import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_598Test.scala.
test("B50-ZK-598", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript>
				Object[] o = new Object[50];
			</zscript>
			<div>
				You should see the red Div occupy the rest of height from the green area.
			</div>
			<div width="500px" height="500px" style="background-color:green">
				<div id="div0" vflex="1" width="400px">
					<div id="div1">
						<listbox rows="7">
							<listitem label="x" forEach="\${o}" />
						</listbox>
					</div>
					<div id="div2" vflex="1" hflex="true" style="background-color:red">
						Div
					</div>
				</div>
			</div>
		</zk>`,
	);
	const div0 = page.locator("zk=$div0");
	const div1 = page.locator("zk=$div1");
	const div2 = page.locator("zk=$div2");

	const innerHeights = (await measure(div1, "height")) + (await measure(div2, "height"));
	await expectEqual(measure(div0, "height"), innerHeights, "two inner div should full-fill the outer div");
});
