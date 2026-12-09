import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1176Test.scala.
test("B60-ZK-1176", async ({ page }) => {
	await runZTL(
		`<?page title="B60-ZK-1176" contentType="text/html;charset=UTF-8"?>
		<zk>
			<window title="B60-ZK-1176" border="normal" width="500px" apply="org.zkoss.zktest.test2.B60_ZK_1176_TestComposer">
				<panel title="Instruction" border="normal">
					<panelchildren>
						<html>
							<p>
								You should see 2 buttons and 2 toolbarbuttons, all with "autodisable" property specified to
								automatically disable every buttons onClick. Normally, the disabled buttons will be re-enabled
								onResponse. In certain use case, the "autodisable" may need to be canceled during onClick when
								certain conditions are met. Naturally, one would call setDisabled(true) when this need arises.
								However, this would not work in ZK 6.01.
							</p>
							<p>
								Please click on buttons that would call setDisabled(true) in onClick(). Those buttons should
								stay disabled after onClick() finishes. Other buttons should behave the same as before.
							</p>
							<p>Test cases:</p>
							<ol>
								<li>Button #1: setDisabled(true) in onClick()</li>
								<li>Button #2: no setDisabled(true in onClick()</li>
								<li>Toolbarbutton #1: setDisabled(true) in onClick()</li>
								<li>Toolbarbutton #1: no setDisabled(true) in onClick()</li>
							</ol>
						</html>
					</panelchildren>
				</panel>
				<separator/>
				<hbox>
					<button id="btn1" label="Button #1" autodisable="self,btn2,tbBtn1,tbBtn2"/>
					<button id="btn2" label="Button #2" autodisable="self,btn1,tbBtn1,tbBtn2"/>
				</hbox>
				<toolbar mold="panel">
					<toolbarbutton id="tbBtn1" mold="toggle" label="Toolbarbutton #1" autodisable="self,btn1,btn2,tbBtn2"/>
					<toolbarbutton id="tbBtn2" mold="toggle" label="Toolbarbutton #2" autodisable="self,btn1,btn2,tbBtn1"/>
				</toolbar>
			</window>
		</zk>`,
	);
	const btn1 = page.locator("zk=.z-button:contains(Button #1)");
	const btn2 = page.locator("zk=.z-button:contains(Button #2)");

	await expect(page.locator("zk=.z-button"), "should see 2 buttons").toHaveCount(2);
	await expect(page.locator("zk=.z-toolbarbutton"), "should see 2 toolbarbuttons").toHaveCount(2);
	await btn1.click();
	await expect(btn2).toBeEnabled(); // the click's change has arrived
	await expect(btn1).toBeDisabled();

	await btn2.click();
	await expect(btn2).toBeEnabled();

	const toolbarbtn1 = page.locator("zk=.z-toolbarbutton:contains(Toolbarbutton #1)");
	const toolbarbtn2 = page.locator("zk=.z-toolbarbutton:contains(Toolbarbutton #2)");

	await toolbarbtn1.click();
	await expect(btn2).toBeEnabled(); // the click's change has arrived
	await expect(toolbarbtn1).toHaveAttribute("disabled", "disabled");

	await toolbarbtn2.click();
	await expect(toolbarbtn2).not.toHaveAttribute("disabled", "disabled");
});
