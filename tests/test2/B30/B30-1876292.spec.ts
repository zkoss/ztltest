import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1876292Test.scala.
test("B30-1876292", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>If I try to type wrong value and then click reset button, the first time
				it reset wrong value, but after typing wrong value the second time,
				cb1.value = null refuses to reset wrong value.

				Or after loading the page and resetting blank combobox or with right value,
				and then type a wrong value, it refuses to reset.</n:p>
			<vbox>
				<combobox id="cb1" constraint="strict"/>
				<zscript>
					cb1.appendItem("aaa").value = "111";
					cb1.appendItem("ccc").value = "333";
				</zscript>
				<button id="reset" label="reset" onClick="cb1.value = null;"/>
			</vbox>
		</zk>`,
	);
	// set speed depended on test case setting
	const combobox = page.locator("zk=.z-combobox").locator("zkn=real"); // its input
	await combobox.focus();
	await combobox.pressSequentially("aaa");
	await blurField(combobox);
	await page.locator("zk=$reset").click();
	await expect(combobox).toHaveValue("");
});
