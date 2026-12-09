import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2684510Test.scala.
test("B36-2684510", async ({ page }) => {
	await runZTL(
		`<zk>
			After clicking the test button, you shall see "&lt;Button b>:onClick:void" below
			<separator/>
			<label id="i"/>
			<zscript><![CDATA[
				public void test(){i.value = "<" + self.getClass().getSimpleName() + " " + self.id+">:"+event.getName()+":"+b;}
			]]></zscript>
			<window>
				<button id="b" label="test" onClick="test()"/>
			</window>
		</zk>`,
	);
	await page.locator("zk=$b").click();
	await expect(page.locator("zk=$i")).toHaveText("<Button b>:onClick:void");
});
