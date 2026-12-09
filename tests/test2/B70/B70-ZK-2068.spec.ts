import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2068Test.scala.
test("B70-ZK-2068", async ({ page }) => {
	await runZTL(
		`<?page title="Portallayout" contentType="text/html;charset=UTF-8"?>
		<zk>
			<window border="normal" title="Portallayout">
				<label multiline="true">
			1.Click "resize",the yellow area will change width.
			2.Resize browser window, the width of yellow area will not be changed.
		</label>
				<button id="btn" label="resize" onClick="click()"/>
				<portallayout>
					<portalchildren id="child1" style="background-color:yellow;" height="450px"  width="30%"/>
					<portalchildren style="background-color:blue;" height="450px" width="30%"/>
					<portalchildren style="background-color:green;" height="450px"  width="30%"/>
				</portallayout>
				<zscript>
					public void click(){
						child1.setWidth("25px");
					}
				</zscript>
			</window>
		</zk>`,
	);
	const pc = page.locator("zk=.z-portalchildren").first(); // the yellow area
	const w = await measure(pc, "width");
	await page.locator("zk=.z-button").click();

	await expect(measure(pc, "width"), "the yellow area will change width").not.toBe(w);
});
