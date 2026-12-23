import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_504Test.scala.
test("B50-ZK-504", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ul><li>You shall see "onCreated received" inside the following window.</li></ul>
			]]></html>

			<zscript><![CDATA[
				public class Tooltip extends org.zkoss.zk.ui.util.GenericForwardComposer {
					Label tip;
					public void onCreate$tip(Event event) {
						tip.setValue("onCreated received");
					}
				}
			]]></zscript>

			<window border="normal" apply="Tooltip">
				<label id="tip"/>
			</window>

		</zk>`,
	);
	await expect(page.locator("zk=.z-label:contains(onCreated received)"), "event fired").toHaveCount(1);
});
