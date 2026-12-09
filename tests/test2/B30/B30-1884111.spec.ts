import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1884111Test.scala.
test("B30-1884111", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>
				<n:ol>
					<n:li>
						Click on "Please Click Me"
					</n:li>
					<n:li>
						Click on "Ok" in the modal window
					</n:li>
					<n:li>
						Modal Window disappears
					</n:li>
					<n:li>
						If the modal window disappears in 7 seconds, it is correct
					</n:li>
				</n:ol>
			</n:p>
			<window id="form" width="750px" height="490px" border="normal"
				contentStyle="background:#D3DBF4;">
				<tabbox width="400px">
					<tabs>
						<tab label="Tab 1" />
						<tab label="Tab 2" />
						<tab label="Tab 3" />
						<tab label="Tab 4" />
					</tabs>
					<tabpanels>
						<tabpanel>This is panel 1</tabpanel>
						<tabpanel>
							<vbox>
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
							</vbox>
						</tabpanel>
						<tabpanel>
							<vbox>
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
							</vbox>
						</tabpanel>
						<tabpanel>
							<vbox>
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
								<textbox visible="false" />
							</vbox>
						</tabpanel>
					</tabpanels>
				</tabbox>
				<button id="myBtn"
					onClick='alert("If you close the dialog, the background shall appear soon (IE7 only)")'
					label="Please Click Me" />
			</window>
		</zk>`,
	);
	const highlighted = page.locator("zk=.z-window-highlighted");
	await page.locator("zk=$myBtn").click();
	await expect(highlighted).toHaveCount(1);
	await page.locator("zk=.z-messagebox-button").click();
	await expect(highlighted).toHaveCount(0);
});
