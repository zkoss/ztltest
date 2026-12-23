import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1230Test.scala.
test("B60-ZK-1230", async ({ page }) => {
	await runZTL(
		`<zk>
			<button label="showPage">
				<attribute name="onClick">
					<![CDATA[
					drillList.getChildren().clear();
					for (int i = 0; i < 2; i++) {
						Listitem li = new Listitem();
						li.appendChild(new Listcell("trackName " + i));
						drillList.appendChild(li);
					}
					pages.setSelectedIndex(1);
					]]>
				</attribute>
			</button>
			<tabbox id="pages" hflex="1" vflex="1">
				<tabs height="50px">
					<tab label="instruction"/>
					<tab label="result"/>
				</tabs>
				<tabpanels>
					<tabpanel>
						<html>
							<ol>
								<li>Click on 'showPage' button.</li>
								<li>You should see in the 'result' tab, a list of 2 items: "trackName 0" and "trackName 1".</li>
								<li>If not, that's an error.</li>
							</ol>
						</html>
					</tabpanel>
					<tabpanel>
						<listbox id="drillList" height="500px"/>
					</tabpanel>
				</tabpanels>
			</tabbox>
		</zk>`,
	);
	await page.locator("zk=@button:contains(showPage)").click();

	const tab = page.locator("zk=.z-tab:contains(result)");
	const tabpanel = page.locator("zk=.z-tabpanel:eq(1)");
	await expect(tab, "should see in the 'result' tab").toContainClass("z-tab-selected");
	await expect(tabpanel, "should see in the 'result' tab").toHaveCSS("display", "block");
	await expect(page.locator("zk=.z-listitem:contains(trackName 0)"), "should see 'trackName 0'").toHaveCount(1);
	await expect(page.locator("zk=.z-listitem:contains(trackName 1)"), "should see 'trackName 1'").toHaveCount(1);
});
