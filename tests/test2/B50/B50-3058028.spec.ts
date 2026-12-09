import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3058028Test.scala.
test("B50-3058028", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ul>
					<li>Test environment: IE</li>
					<li>Press TAB to change focus to "bb"</li>
					<li>Press TAB again and the focus shall switch to "cc"</li>
				</ul>
			]]></html>

			<textbox focus="true"/>
			<combobox value="bb">
				<comboitem label="aa"/>
				<comboitem label="bb"/>
			</combobox>
			<combobox value="cc">
				<comboitem label="aa"/>
				<comboitem label="bb"/>
			</combobox>
		</zk>`,
	);
	await page.locator("zk=@textbox").press("Tab");
	const inp = page.locator("zk=.z-combobox").first().locator("zkn=real"); // the "bb" Combobox's input
	await expect(page.locator("zk=.z-combobox:eq(0)").locator("zkn=real")).not.toHaveCSS("box-shadow", ""); // its input
	await inp.press("Tab");
	await expect(page.locator("zk=.z-combobox:eq(1)").locator("zkn=real")).not.toHaveCSS("box-shadow", ""); // its input
});
