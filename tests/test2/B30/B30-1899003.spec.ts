import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1899003Test.scala.
test("B30-1899003", async ({ page }) => {
	await runZTL(
		`<window>
			<html><![CDATA[
				Test Environment: IE6<br/>
				Expected Result: you shall see a blue line between abc and xyz
			]]></html>
			<vbox width="100%">
				<label value="abc" />
				<label value="xyz" />
			</vbox>
			<style>
				tr.z-vbox-separator td {border-bottom: 1px solid blue}
			</style>
		</window>`,
	);
	const real = page.locator("zk=.z-vbox").locator("zkn=real"); // its table of rows
	const sep = real.locator("zk=tr").nth(1); // the row between the labels
	await expect(sep.locator("xpath=preceding-sibling::*[1]")).toHaveText("abc");
	await expect(sep.locator("xpath=following-sibling::*[1]")).toHaveText("xyz");
	await expect(sep).toContainClass("z-vbox-separator");
	await expect(sep.locator("zk=td")).toHaveCSS("border-bottom-color", "rgb(0, 0, 255)"); // blue
});
