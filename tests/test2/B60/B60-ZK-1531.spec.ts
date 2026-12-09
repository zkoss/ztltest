import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1531Test.scala.
test("B60-ZK-1531", async ({ page }) => {
	await runZTL(
		`<?page title="new page title" contentType="text/html;charset=UTF-8"?>
		<zk>
			<window id="win1" title="new page title" border="normal">
				Right click on the button, should only see "Right clicked" message showed.<separator/>
				<button image="/img/inet.png" onClick='lbl.value="Left Clicked"' onRightClick='lbl.value="Right Clicked"'></button>
				<label id="lbl" style="color: red"/>
			</window>
		</zk>`,
	);
	await page.locator("zk=.z-button").click({ button: "right" });
	await expect(
		page.locator("zk=.z-label:contains(Right Clicked)"),
		"should only see 'Right clicked' message showed.",
	).toHaveCount(1);
	await expect(
		page.locator("zk=.z-label:contains(Left Clicked)"),
		"should only see 'Right clicked' message showed.",
	).toHaveCount(0);
});
