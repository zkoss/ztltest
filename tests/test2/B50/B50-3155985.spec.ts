import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3155985Test.scala.
test("B50-3155985", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				long begin = 0;
				class MyComposer extends org.zkoss.zk.ui.util.GenericForwardComposer {
					public void onClick$btn() {
						timer.stop();
						timer.start();
						begin = System.currentTimeMillis();
						inf.appendChild(new Label("timer started"));
					}
					public void onTimer$timer() {
						inf.appendChild(new Label("timer fired: " + (System.currentTimeMillis() - begin) /1000));
					}
				}
			]]></zscript>
			<div apply="MyComposer">
				<html><![CDATA[
					<ol>
						<li>Click the Fire button</li>
						<li>Then, "timer started" apears, and after 3 seconds, "timer fired: 3" appears</li>
					</ol>
				]]></html>

				<timer id="timer" running="false" repeats="false" delay="3000" />
				<button id="btn" label="Fire"/>
				<vlayout id="inf"/>
			</div>
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	await expect(page.locator("zk=@label:eq(0)")).toHaveText("timer started");
	await page.waitForTimeout(2000); // the page's 3 s timer must not have fired yet
	await expect(page.locator("zk=@label:eq(1)")).toHaveCount(0);
	await expect(page.locator("zk=@label:eq(1)")).toContainText("timer fired:");
});
