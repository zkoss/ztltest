import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2182062Test.scala.
test("B35-2182062", async ({ page }) => {
	await runZTL(
		`<window>
			The two inner tabbox should not have scroll button
			<tabbox width="400px" height="200px">
				<tabs>
					<tab label="Tab 1 test long text"/>
					<tab label="Tab 2 test long text"/>
					<tab label="Tab 2 test long text"/>
					<tab label="Tab 2 test long text"/>
					<tab label="Tab 2 test long text"/>
					<tab label="Tab 3 test long text"/>
					<tab label="Tab 4 test long text"/>
				</tabs>
				<tabpanels>
					<tabpanel>
						<tabbox width="200px">
							<tabs>
								<tab label="Tab 1"/>
								<tab label="Tab 2"/>
							</tabs>
							<tabpanels>
								<tabpanel>
									This is panel
										1
								</tabpanel>
								<tabpanel>
									This is panel 2 The
										second panel
								</tabpanel>
							</tabpanels>
						</tabbox>
						<tabbox width="200px" tabscroll="false">
							<tabs>
								<tab label="Tab 1"/>
								<tab label="Tab 2"/>
							</tabs>
							<tabpanels>
								<tabpanel>
									This is panel
										1
								</tabpanel>
								<tabpanel>
									This is panel 2 The
										second panel
								</tabpanel>
							</tabpanels>
						</tabbox>
					</tabpanel>
					<tabpanel>
						This is panel 2 The second panel
					</tabpanel>
					<tabpanel>
						This is panel 3
					</tabpanel>
					<tabpanel>
						This is panel 4
					</tabpanel>
				</tabpanels>
			</tabbox>
		</window>`,
	);
	const tabbox = page.locator("zk=@tabbox").first(); // the outer one

	// Verify that there is only one right scroll button (the outer tabbox)
	await expect(tabbox.locator("zkn=right"), "There should be only one scrolled tabbox").toHaveCount(1);

	// Verify that there is only one left scroll button (the outer tabbox)
	await expect(tabbox.locator("zkn=left"), "There should be only one scrolled tabbox").toHaveCount(1);
});
