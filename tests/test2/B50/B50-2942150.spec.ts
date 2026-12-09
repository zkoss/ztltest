import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2942150Test.scala.
test("B50-2942150", async ({ page }) => {
	await runZTL(
		`<window title="" border="normal">
			Please click the combobox in IE, the dropdown list can't be shown.
			<combobox id="cb" disabled="true" readonly="true">
				<comboitem label="A"></comboitem>
				<comboitem label="B"></comboitem>
				<comboitem label="C"></comboitem>
				<comboitem label="D"></comboitem>
			</combobox>
		</window>`,
	);
	await page.locator("zk=$cb").locator("zkn=btn").click(); // its drop-down button
	await expect(page.locator("zk=.z-combobox").locator("zkn=pp")).toBeHidden(); // its popup
});
