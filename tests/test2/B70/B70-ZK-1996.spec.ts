import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_1996Test.scala.
test("B70-ZK-1996", async ({ page }) => {
	await runZTL(
		`<window title="Click Navitem Label" border="normal" width="300px" height="300px">
			<navbar id="nb" collapsed="false">
				<navitem label="Click me!" onClick='msg.appendChild(new Label("[click]"));' iconSclass="z-icon-flag"/>
			</navbar>
			Click on the "Click me!", it would show [click] once:
			<div id="msg">
			</div>
		</window>`,
	);
	await page.locator("zk=.z-navitem").click();
	await expect(page.locator("zk=.z-div .z-label:contains([click])"), "it would show [click] once").toHaveCount(1);
});
