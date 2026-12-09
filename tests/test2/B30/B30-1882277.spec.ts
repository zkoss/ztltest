import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1882277Test.scala.
test("B30-1882277", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>Click tab1 and then click tab2, you should see the tabpanel of tab2 with scrollbar(Safari only).</n:p>
			<tabbox width="400px" mold="accordion">
				<tabs>
					<tab label="Tab 1"/>
					<tab label="Tab 2" selected="true"/>
				</tabs>
				<tabpanels>
					<tabpanel height="100px" style="background:yellow">This
						is panel 1</tabpanel>
					<tabpanel height="100px"
						style="background:blue;overflow:auto">This is panel 2
						<div height="200px">___</div>The second panel
					</tabpanel>
				</tabpanels>
			</tabbox>
		</zk>`,
	);
	await page.locator("zk=.z-tab").nth(0).click();
	// I leave some time let animate works ,
	// make sure it works.
	let $cave = page.locator("zk=.z-tabpanel-content:eq(0)");
	await expect
		.poll(async () => (await measure($cave, "outerHeight")) >= (await measure($cave, "scrollHeight")))
		.toBe(true);
	await page.locator("zk=.z-tab").nth(1).click();
	await waitResponse(); // the panel's slide leaves no mark when it ends
	// I leave some time let animate works ,
	// make sure it works.
	$cave = page.locator("zk=.z-tabpanel-content:eq(1)");
	await expect
		.poll(async () => (await measure($cave, "outerHeight")) < (await measure($cave, "scrollHeight")))
		.toBe(true);
});
