import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2990657Test.scala.
test("B50-2990657", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>Set Combobox autocomplete="false" doesn't work, still has autocomplete</div>
			<div>Type in the combobox "ab" and press enter, the text in the combobox should be "ab", not "abacus"</div>

			<combobox id="combo" autodrop="true" autocomplete="false"/>
			<zscript>
				String[] _dict = {
					"abacus", "accuracy", "acuity", "adage", "afar", "after", "apple",
					"jump", "jungle", "jungle fever"
				};
				ListModel dictModel= new SimpleListModel(_dict);
				combo.setModel(dictModel);
			</zscript>
		</zk>`,
	);
	const real = page.locator("zk=$combo").locator("zkn=real"); // its input
	await real.focus();
	await real.pressSequentially("ab");
	await real.press("Enter");
	await expect(page.locator("zk=.z-combobox").locator("zkn=real")).toHaveValue("ab"); // its input
});
