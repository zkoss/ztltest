import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2925493Test.scala.
test("B50-2925493", async ({ page }) => {
	await runZTL(
		`<zk>
			Please check the combobox will fire onChange event after select an item and focus out of combobox
			<vbox>
				Auto-complete Combobox:
				<combobox id="combo" autodrop="true"
					onChange='alert(self.getValue()); if(self.getSelectedItem()!=null)msg.value=self.getSelectedItem().getLabel()'
					constraint="no empty" />
				<label value="select:" />
				<label id="msg" />
				<hbox>
					<checkbox checked="true"
						onCheck="combo.autodrop = self.checked"
						label="auto drop popup when typing" />
					<checkbox checked="true"
						onCheck="combo.buttonVisible = self.checked" label="button visible" />
				</hbox>
			</vbox>
			<zscript>
				String[] _dict = { "abacus", "accuracy", "acuity", "adage", "afar",
						"after", "apple", "bible", "bird", "bingle", "blog", "cabane",
						"cape", "cease", "cedar", "dacron", "defacto", "definable",
						"deluxe", "each", "eager", "effect", "efficacy", "far", "far from",
						"girl", "gigantean", "giant", "home", "honest", "huge",
						"information", "inner", "jump", "jungle", "jungle fever", "kaka",
						"kale", "kame", "lamella", "lane", "lemma", "master", "maxima",
						"music", "nerve", "new", "number", "omega", "opera", "pea",
						"peace", "peaceful", "rock", "RIA", "sound", "spread", "student",
						"super", "tea", "teacher", "unit", "universe", "vector", "victory",
						"wake", "wee", "weak", "web2.0", "xeme", "yea", "yellow", "zebra",
						"zk",
				};
				ListModel dictModel = new SimpleListModel(_dict);
				combo.setModel(dictModel);
			</zscript>
		</zk>`,
	);
	const inp = page.locator("zk=.z-combobox").locator("zkn=real"); // its input
	await inp.focus();
	await inp.pressSequentially("a");
	await waitResponse(); // the check below must see the reply, and an item click during the slide-down can be lost
	await expect(inp).not.toHaveValue("A");
	await expect(page.locator("zk=.z-comboitem").first()).toBeVisible();
	await page.locator("zk=.z-comboitem:eq(0)").click();
	await page.locator("zk=.z-window-highlighted @button").click(); // the alert's button
	await expect(page.locator("zk=$msg")).toHaveText("abacus");
});
