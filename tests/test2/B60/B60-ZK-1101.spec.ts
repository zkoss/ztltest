import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1101Test.scala.
test("B60-ZK-1101", async ({ page }) => {
	await runZTL(
		`<zk>
			Please click the addChild 2~3 times, you should see 2,1,0 in order, not 0, 1, 2.
			<zscript>
				Panel newPanel(){
					Panel p = new Panel();
					Panelchildren pc = new Panelchildren();
					p.appendChild(pc);
					pc.appendChild(new Label(ptc.getChildren().size() + ""));
					return p;
				}
			</zscript>
			<portallayout id="p">
				<portalchildren id="ptc">
				</portalchildren>
			</portallayout>
			<button label="addChild" onClick='p.setPanel(newPanel(), 0, 0)'/>
		</zk>`,
	);
	for (let it = 1; it <= 3; it++) {
		await page.locator("zk=.z-button:contains(addChild)").click();
		await expect(page.locator("zk=.z-panel")).toHaveCount(it); // the click's change has arrived
	}

	await expect(page.locator("zk=.z-panel .z-label"), "should see 2,1,0 in order, not 0, 1, 2.").toHaveText([
		"2",
		"1",
		"0",
	]);
});
