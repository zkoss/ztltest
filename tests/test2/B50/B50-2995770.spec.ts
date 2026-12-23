import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2995770Test.scala.
test("B50-2995770", async ({ page }) => {
	await runZTL(
		`<zk>
			<window title="Region Disappears" border="normal">
				<tabbox>
					<tabs>
						<tab id="t1" label="tab 1" />
						<tab id="t2" label="tab 2" />
					</tabs>
					<tabpanels>
						<tabpanel>
							<borderlayout height="500px">
								<center>
									<label value="center" />
								</center>
								<east id="east" size="200px" collapsible="true" open="false">
									<label value="east" />
								</east>
							</borderlayout>
						</tabpanel>
						<tabpanel>
							<button id="btn" label="Go" onClick="east.open = true" />
						</tabpanel>
					</tabpanels>
				</tabbox>
			</window>
		</zk>`,
	);
	const east = page.locator("zk=$east");
	const colled = east.locator("zkn=colled"); // its collapsed bar
	await page.locator("zk=$t2").click();
	await page.locator("zk=$btn").click();
	await page.locator("zk=$t1").click();
	await waitResponse(); // the check below must see the shown tab's layout
	await expect(measure(east.locator("zkn=real"), "outerWidth")).toBe(200); // the open region
});
