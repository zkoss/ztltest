import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3014660Test.scala.
test("B50-3014660", async ({ page }) => {
	await runZTL(
		`<zk>
			Please type "abx" into the combobox, and then you should see "ab" in the combobox.
			<combobox id="combo" autodrop="true">
				<attribute name="onChanging"><![CDATA[
					if (event.getValue().equals("abx")) {
						self.setValue("ab");
					}
				]]></attribute>
			</combobox>
			<zscript><![CDATA[
				String[] _dict = { "abacus", "accuracy" };
				ListModel dictModel = new SimpleListModel(_dict);
				combo.setModel(dictModel);
			]]></zscript>
		</zk>`,
	);
	const combo = page.locator("zk=$combo");
	const real = combo.locator("zkn=real"); // its input
	await combo.focus();
	await real.pressSequentially("abx");
	await blurField(real);
	await expect(real).toHaveValue("ab");
});
