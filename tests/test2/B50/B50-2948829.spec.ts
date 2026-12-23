import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2948829Test.scala.
test("B50-2948829", async ({ page }) => {
	await runZTL(
		`<?page title="new page title" contentType="text/html;charset=UTF-8"?>
		<?taglib uri="http://www.zkoss.org/dsp/web/core" prefix="c" ?>
		<div>
			<html><![CDATA[
				Test environment: ZK EE
				<ol>
					<li>Click the dropdown button</li>
					<li>Click the icon before "level 1.1" to see if two more items are shown (level 1.1.1 and level 1.1.2)</li>
					<li>Click the "ZK" tab to see if "The second tabpanel" is shown</li>
				</ol>
			]]></html>

			<bandbox>
				<bandpopup>
					<tree width="100%" style="border:0px;" height="100%">
						<treechildren style="background-image: url(\${c:encodeURL('/img/gradient2.jpg')});">
							<treeitem open="true">
								<treerow>
									<treecell label="Start"
										style="color:#15428b; font-weight:bold; font-size:11px" />
								</treerow>
								<treechildren
									style="background-image: url(\${c:encodeURL('/img/gradient2.jpg')});">
									<treeitem open="true">
										<treerow>
											<treecell
												label="level 1"
												style="color:#15428b; font-weight:bold; font-size:11px" />
										</treerow>
										<treechildren
											style="background-image: url(\${c:encodeURL('/img/gradient2.jpg')});">
											<treeitem open="false">
												<treerow>
													<treecell
														label="level 1.1"
														style="color:#15428b; font-weight:bold; font-size:11px" />
												</treerow>
												<treechildren>
													<treeitem>
														<treerow>
															<treecell
																label="level 1.1.1"
																style="color:#15428b; font-weight:bold; font-size:11px" />
														</treerow>
													</treeitem>
													<treeitem>
														<treerow>
															<treecell
																label="level 1.1.2"
																style="color:#15428b; font-weight:bold; font-size:11px" />
														</treerow>
													</treeitem>
												</treechildren>
											</treeitem>
											<treeitem>
												<treerow>
													<treecell
														label="level 1.2"
														style="color:#15428b; font-weight:bold; font-size:11px" />
												</treerow>
												<treechildren>
													<treeitem>
														<treerow>
															<treecell
																label="level 1.2.1"
																style="color:#15428b; font-weight:bold; font-size:11px" />
														</treerow>
													</treeitem>
													<treeitem>
														<treerow>
															<treecell
																label="level 1.2.2"
																style="color:#15428b; font-weight:bold; font-size:11px" />
														</treerow>
													</treeitem>
												</treechildren>
											</treeitem>
										</treechildren>
									</treeitem>
								</treechildren>
							</treeitem>
						</treechildren>
					</tree>
					<tabbox width="300px">
						<tabs>
							<tab id="tab1" label="AJAX"/>
							<tab id="tab2" label="ZK"/>
						</tabs>
						<tabpanels>
							<tabpanel id="p1">
								The first tabpanel
							</tabpanel>
							<tabpanel id="p2">
								The second tabpanel
							</tabpanel>
						</tabpanels>
					</tabbox>
				</bandpopup>
			</bandbox>

		</div>`,
	);
	const level11 = page.locator("zk=.z-treerow:contains(level 1.1)");
	const tabpanels = page.locator("zk=.z-tabpanel");
	await page.locator("zk=.z-bandbox").locator("zkn=btn").click(); // its drop-down button
	await waitResponse(); // the check below must see the reply
	await expect(level11).toHaveCount(1);
	await level11.locator("zkn=icon").click(); // its open icon
	await expect(level11).toHaveCount(3);
	await expect(page.locator("zk=.z-treerow:eq(3)")).toContainText("level 1.1.1");
	await expect(page.locator("zk=.z-treerow:eq(4)")).toContainText("level 1.1.2");
	await expect(tabpanels).toHaveCount(1);
	await page.locator("zk=$tab2").click();
	await expect(tabpanels).toHaveCount(2);
	await expect(page.locator("zk=.z-tabpanel:eq(0)")).toBeHidden();
	await expect(page.locator("zk=.z-tabpanel:eq(1)")).toBeVisible();
});
