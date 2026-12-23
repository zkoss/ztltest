import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2192Test.scala.
test("B70-ZK-2192", async ({ page }) => {
	await runZTL(
		`<zk xmlns:w='client'>
			<label multiline="true">
		1. Click the "Slide" button.
		2. When the window is sliding, click the combobutton.
		3. The popup should show up.
	</label>
			<button label="Slide" w:onClick="jq(this.$f('t')).slideToggle(5000)" />
			<zscript><![CDATA[
				ListModelList lm = new ListModelList(Arrays.asList(new String[] { "David",
					"Thomas", "Steven"}));
			]]></zscript>
			<combobox model="\${lm}"/>
			<window id="t" title="This is a Window" border="normal" height="400px" />
		</zk>`,
	);
	const cb = page.locator("zk=.z-combobox");
	await page.locator("zk=.z-button").click();
	await cb.locator("zkn=btn").click(); // its drop-down button
	await expect(cb.locator("zkn=pp"), "The popup should show up").toBeAttached(); // its popup
});
