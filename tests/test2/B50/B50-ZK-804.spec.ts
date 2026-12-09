import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_804Test.scala.
test("B50-ZK-804", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				1. Click on the button. You should NOT see javascript Exception.
			</div>
			<button label="Go">
				<attribute name="onClick"><![CDATA[
					Tabpanels tps = new Tabpanels();
					tps.parent = tabbox;
					Tabpanel tp = new Tabpanel();
					tp.parent = tps;
					tp.appendChild(new Label("Tabpanel Content"));
				]]></attribute>
			</button>
			<tabbox id="tabbox">
				<tabs>
					<tab label="Tab"/>
				</tabs>
			</tabbox>
		</zk>`,
	);
	await page.locator("zk=.z-button:contains(Go)").click();
	await expect(page.locator("zk=@tabpanel")).toBeVisible(); // the click's change has arrived
	await expect(page.locator("zk=.z-error"), "should see no javascript Exception").toHaveCount(0);
});
