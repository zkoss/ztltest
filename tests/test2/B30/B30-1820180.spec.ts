import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1820180Test.scala.
test("B30-1820180", async ({ page, viewport }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>
		<window id="root" border="normal" >
			<html><![CDATA[

				1. When resizing the page by dragging the right bottom corner of browser window or by
				clicking the maximum/minimum buttons, the "display area" ( enclosed by the
				border) of the panels should resize to fit the browser window size. <br/>
				2. Instead the area resizes in a random pattern, by clicking the maximum/minimum buttons a few times, the
				left pane should not occupy the whole page, leaving no space to the right pane. <br/>
			]]></html>

			<hbox width="600px" sizedByContent="false">

				<tabbox id="tabbox" style="width:100%">

					<tabs>
						<tab label="Tab 1" />
						<tab label="Tab 2" />
					</tabs>

					<tabpanels>

						<tabpanel>
							<tree id="ncstree" vflex="true" >

								<treechildren>
									<treeitem label="group 1" open="false" />
									<treeitem label="group 2" open="false" />
									<treeitem label="group 3" open="false" />
									<treeitem label="group 4" open="false" />
									<treeitem label="group 5" open="false" />
									<treeitem label="group 6" open="false" />
									<treeitem label="group 7" open="false" />
									<treeitem label="group 8" open="false" />
									<treeitem label="group 9" open="false" />
									<treeitem label="group 10" open="false" />
								</treechildren>

							</tree>
						</tabpanel>

						<tabpanel>
						</tabpanel>

					</tabpanels>

				</tabbox>

				<splitter id="split"/>

				<window id="contents" width="100%" height="100%" border="none" >
				</window>


			</hbox>
		</window>`,
	);
	const tabbox = page.locator("zk=$tabbox");
	let owidth = await measure(tabbox, "outerWidth");
	await windowResizeTo(500, 500);
	await expect.poll(async () => owidth - (await measure(tabbox, "outerWidth")) < 2).toBe(true);
	await windowResizeTo(viewport!.width, viewport!.height);
	await expect.poll(async () => owidth - (await measure(tabbox, "outerWidth")) < 2).toBe(true);
	owidth = await measure(tabbox, "outerWidth");
	// 1 px inside its top-left corner: Firefox and WebKit floor the point, and at 0,0 that lands outside the splitter
	await dragdropTo(page.locator("zk=$split"), { x: 1, y: 1 }, { x: -19, y: 1 });
	await expectEqualWithin(owidth - 20, measure(tabbox, "outerWidth"), 1);
});
