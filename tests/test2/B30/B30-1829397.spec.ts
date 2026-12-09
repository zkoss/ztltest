import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1829397Test.scala.
test("B30-1829397", async ({ page }) => {
	await runZTL(
		`<window title="Test of on-shot timer" xmlns:html="http://www.w3.org/1999/xhtml">
			<vbox id="v">
				You shall see only one label below:
				<timer delay="1000" repeats="false">
					<attribute name="onTimer">
						v.appendChild(new Label("You shall see this label only once!!! running:"+self.running));
					</attribute>
				</timer>
			</vbox>
		</window>`,
	);
	const labels = page.locator("zk=.z-label");
	await expect(page.locator("zk=$v")).toBeVisible();
	await expect(labels.nth(0)).toContainText("You shall see only one label below:"); // the vbox's text
	await expect(labels.nth(1)).toContainText("You shall see this label only once!!!"); // the label the timer adds
});
