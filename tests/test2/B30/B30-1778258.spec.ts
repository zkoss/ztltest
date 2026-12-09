import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1778258Test.scala.
test("B30-1778258", async ({ page }) => {
	await runZTL(
		`<?taglib uri="http://www.zkoss.org/dsp/web/core" prefix="c"?>
		<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>It's true, you should see the image after you click the button.</n:p>
			<window id="w1" title="Foo">
				<button id="btn1" label="click me"/>
				<vbox id="w2" fulfill="btn1.onClick">
					<div style="padding: 10px; background:
						url(\${c:encodeURL('/img/battery.gif')});">
						ABCD
					</div>
				</vbox>
			</window>
		</zk>`,
	);
	const div = page.locator("zk=@box @div");
	await expect(div).toHaveCount(0);
	await page.locator("zk=$btn1").click();
	await expect(div).toHaveCount(1);
});
