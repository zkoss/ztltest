import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_623Test.scala.
test("B50-ZK-623", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				You should see the green area have height 400px, no larger.
			</div>
			<vbox id="vbox" height="400px" width="200px" style="background-color:green">
				<div id="div1" vflex="min">
					<div height="200px" style="background-color:blue">Div 1</div>
				</div>
				<div id="div2" vflex="1" width="100px" style="background-color:red">
					Div 2
				</div>
			</vbox>
		</zk>`,
	);
	await expect(measure(page.locator("zk=$vbox"), "height"), "the height of vbox should equal to 400").toBe(400);
});
