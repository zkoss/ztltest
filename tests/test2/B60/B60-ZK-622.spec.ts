import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_622Test.scala.
test("B60-ZK-622", async ({ page }) => {
	await runZTL(
		`<window id="w" mode="modal" xmlns:n="http://www.zkoss.org/2005/zk/native" width="500px">
			<n:p>Please click the "female" radio, and then click the "show" button, and then you should see that only "female" is checked and the label "undefined" is shown</n:p>
			<radiogroup id="radiochoice">
				<radio id="male1" label="male" checked="true" />
				<radio id="female" label="female" />
			</radiogroup>
			<button id="btn" label="show" xmlns:w="client" w:onClick='this.$f("log").setValue(jq("$male1 input").attr("checked")+"");'/>
			<label id="log"/>
		</window>`,
	);
	// skip ie6/7, browser issue
	await page.locator("zk=$female").locator("zkn=real").click(); // its input
	await page.locator("zk=$btn").click();
	// the male radio's input
	await expect(page.locator("zk=$male1").locator("zkn=real"), "mail should not be checked").not.toBeChecked();
	await expect(prop(page.locator("zk=$log"), "innerHTML"), "label 'undefined' is shown").toContain("undefined");
});
