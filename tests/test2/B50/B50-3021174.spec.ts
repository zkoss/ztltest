import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3021174Test.scala.
test("B50-3021174", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ul>
					<li>Click "show popup window" shall not cause js error</li>
				</ul>
			]]></html>
			<button id="btn" label="click" >
				<attribute name="onClick"><![CDATA[
					createEvent.setLeft("100px");
					createEvent.visible = true;
				]]></attribute>
			</button>
			<window width="400px" title="Create Event" border="normal"
				id="createEvent" mode="popup" visible="false"  closable="true"/>
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	await expect(page.locator("zk=$createEvent")).toBeVisible(); // the click's change has arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
