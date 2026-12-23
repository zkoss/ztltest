import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3026292Test.scala.
test("B50-3026292", async ({ page }) => {
	await runZTL(
		`<zk>
			<html>
				<![CDATA[
					<ol>
						<li>Click the button</li>
						<li>Check the label, it shall in the bandpopup of the bandbox</li>
					</ol>
				]]>
			</html>
			<zscript><![CDATA[
				void addPop(){
					Bandpopup bandpopup = new Bandpopup();
					bandpopup.setParent(bandbox);
					bandpopup.appendChild(new Label("label"));
				}
			]]></zscript>
			<bandbox id="bandbox"/>
			<button id="b" label="add bandpopup" onClick="addPop()"/>
		</zk>`,
	);
	await page.locator("zk=$b").click();
	await page.locator("zk=$bandbox").locator("zkn=btn").click(); // its drop-down button
	const pp = page.locator("zk=.z-bandbox").locator("zkn=pp"); // its popup
	await expect(pp.locator("zk=.z-label")).toHaveText("label");
});
