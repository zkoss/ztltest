import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3284663Test.scala.
test("B50-3284663", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click on the Radio. The messagebox should NOT be shown. Otherwise it is a bug.</li>
					<li>Click on the Button. A messagebox should popup. Otherwise it is a bug.</li>
				</ol>
			]]></html>
			<zscript><![CDATA[
				import org.zkoss.zk.au.*;
				AuService as = new AuService() {
					public boolean service(AuRequest request, boolean everError) {
						if("onCheck".equals(request.getCommand()))
							Messagebox.show("AuService: onCheck");
						return false;
					}
				};
			]]></zscript>
			<radiogroup>
				<radio id="r1" label="A" checked="false" auService="\${as}" />
			</radiogroup>
			<button label="Save" onClick="" />
		</zk>`,
	);
	const alert = page.locator('zk=@window[title="ZK Test"]'); // ZK's alert
	await page.locator("zk=$r1").locator("zkn=real").click(); // its input
	await waitResponse(); // the check below must see the reply
	await expect(alert).toHaveCount(0);
	await page.locator("zk=@button").click();
	await expect(alert.locator("zk=@label")).toHaveText("AuService: onCheck");
});
