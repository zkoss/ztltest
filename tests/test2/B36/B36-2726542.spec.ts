import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2726542Test.scala.
test("B36-2726542", async ({ page }) => {
	await runZTL(
		`<zk xmlns:w="http://www.zkoss.org/2005/zk/client">
			<div id="outer" style="overflow-y: scroll; height: 200px;">
				<button label="test" w:onClick='this.$f("outer").$n().scrollTop=200;jq(this.$f("l1")).val(zk(this.$f("outer")).revisedOffset()[1]);'/>
				<div style="height: 800px;background:red;"/> </div>
			<label id="l1"/>
			After click the test button, you should see the message "top, 0".
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await expect(prop(page.locator("zk=$l1"), "value")).toContain("0");
});
