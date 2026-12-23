import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2468048Test.scala.
test("B35-2468048", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>You shall see three windows: A window, B window, and C window.</li>
					<li>C window is inside A window</li>
					<li>Press 'show variable x' button inside C window. You shall see popup "A".</li>
					<li>Press 'Move C window with div wrapper from A to B' button.</li>
					<li>You shall see C window is moved to be inside B window.</li>
					<li>Now press 'show variable x' button inside C window again. You shall see popup "B".</li>
					<li>Done</li>
				</ol>
			]]></html>

			<window id="levelA" title="A window" width="500px" border="normal">
				<custom-attributes x="A"/>
				<div id="levelC_wrapper">
					Following is C Window :
					<window id="levelC" title="C window" width="400px" border="normal">
						<button id="btn" label="show variable x" onClick='alert(self.getAttribute("x", true))'/>
					</window>
				</div>
			</window>

			<space spacing="50px" bar="true"/>

			<window id="levelB" title="B window" width="500px" border="normal">
				<variables x="B"/>
			</window>

			<space spacing="50px" bar="true"/>

			<div>
				<button label="Move C window with div wrapper from A to B">
					<attribute name="onClick">
						Component c = Path.getComponent("/levelA/levelC_wrapper");
						c.setParent(levelB);
					</attribute>
				</button>
			</div>

		</zk>`,
	);
	const btn = page.locator("zk=$btn");
	const message = page.locator("zk=.z-messagebox > span.z-label:eq(0)"); // the alert's message
	await btn.click();
	await expect(message).toHaveText("A");
	await page.locator("zk=.z-messagebox-window @button").click();
	await page.locator("zk=@button.z-button:eq(1)").click(); // "Move C window with div wrapper from A to B"
	await expect(page.locator("zk=$levelB").locator("zk=$btn")).toBeVisible(); // the click's change has arrived
	await btn.click();
	await expect(message).toHaveText("B");
});
