import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1752477Test.scala.
test("B30-1752477", async ({ page }) => {
	await runZTL(
		`<window title="checkbox demo" border="normal">
			See if the position of combobox image is right.
			<groupbox mold="3d" height="100%" width="100%">
				<caption label="test something" />
				Combobox:
				<vbox>
					<combobox id="cb1">
						<comboitem label="Simple and Rich"/>
						<comboitem label="Cool!"/>
						<comboitem label="Thumbs Up!"/>
					</combobox>
					<combobox id="cb2">
						<comboitem label="Simple and Rich"
							description="The simplest way to make Web applications rich"/>
						<comboitem label="Cool!"
							description="The coolest technology"/>
						<comboitem label="Ajax and RIA"
							description="Rich Internet Application by Ajax"/>
					</combobox>
					<combobox  id="cb3">
						<comboitem label="Simple and Rich" image="/test2/img/coffee.gif"
							description="The simplest way to make Web applications rich"/>
						<comboitem label="Cool!" image="/test2/img/corner.gif"
							description="The coolest technology"/>
						<comboitem label="Ajax and RIA" image="/test2/img/cubfirs.gif"
							description="Rich Internet Application by Ajax"/>
					</combobox>

					<separator bar="true"/>
					Auto-complete:
					<combobox autodrop="true"  id="cb4"/>
					<zscript>
						String[] _dict = {
							"abacus", "accuracy", "acuity", "adage", "afar", "after", "apple",
							"bible", "bird", "bingle", "blog",
							"cabane", "cape", "cease", "cedar",
							"dacron", "defacto", "definable", "deluxe",
							"each", "eager", "effect", "efficacy",
							"far", "far from",
							"girl", "gigantean", "giant",
							"home", "honest", "huge",
							"information", "inner",
							"jump", "jungle", "jungle fever",
							"kaka", "kale", "kame",
							"lamella", "lane", "lemma",
							"master", "maxima", "music",
							"nerve", "new", "number",
							"omega", "opera",
							"pea", "peace", "peaceful",
							"rock", "RIA",
							"sound", "spread", "student", "super",
							"tea", "teacher",
							"unit", "universe",
							"vector", "victory",
							"wake", "wee", "weak", "web2.0",
							"xeme",
							"yea", "yellow",
							"zebra", "zk",

						};
						ListModel dictModel= new SimpleListModel(_dict);
						cb4.setModel(dictModel);
					</zscript>
					<hbox>
						<checkbox checked="true" onCheck="combo.autodrop = self.checked"
							label="auto drop popup when typing"/>
						<checkbox checked="true" onCheck="combo.buttonVisible = self.checked"
							label="button visible"/>
					</hbox>
				</vbox>
			</groupbox>
		</window>`,
	);
	const cb1 = page.locator("zk=$cb1");
	const cb2 = page.locator("zk=$cb2");
	const cb3 = page.locator("zk=$cb3");
	const cb4 = page.locator("zk=$cb4");
	// each Combobox's drop-down button
	const btn1 = cb1.locator("zkn=btn");
	const btn2 = cb2.locator("zkn=btn");
	const btn3 = cb3.locator("zkn=btn");
	const btn4 = cb4.locator("zkn=btn");
	// each Combobox's drop-down icon
	const i1 = cb1.locator("zk=i");
	const i2 = cb2.locator("zk=i");
	const i3 = cb3.locator("zk=i");
	const i4 = cb4.locator("zk=i");
	await expect.poll(async () => (await measure(cb1, "outerWidth")) - (await measure(cb2, "outerWidth"))).toBe(0);
	await expect.poll(async () => (await measure(cb2, "outerWidth")) - (await measure(cb3, "outerWidth"))).toBe(0);
	await expect.poll(async () => (await measure(cb3, "outerWidth")) - (await measure(cb4, "outerWidth"))).toBe(0);
	await expect.poll(async () => (await measure(btn1, "outerWidth")) - (await measure(btn2, "outerWidth"))).toBe(0);
	await expect.poll(async () => (await measure(btn2, "outerWidth")) - (await measure(btn3, "outerWidth"))).toBe(0);
	await expect.poll(async () => (await measure(btn3, "outerWidth")) - (await measure(btn4, "outerWidth"))).toBe(0);
	await expect.poll(async () => (await measure(i1, "outerWidth")) - (await measure(i2, "outerWidth"))).toBe(0);
	await expect.poll(async () => (await measure(i2, "outerWidth")) - (await measure(i3, "outerWidth"))).toBe(0);
	await expect.poll(async () => (await measure(i3, "outerWidth")) - (await measure(i4, "outerWidth"))).toBe(0);
	await expect.poll(async () => (await measure(cb1, "outerHeight")) - (await measure(cb2, "outerHeight"))).toBe(0);
	await expect.poll(async () => (await measure(cb2, "outerHeight")) - (await measure(cb3, "outerHeight"))).toBe(0);
	await expect.poll(async () => (await measure(cb3, "outerHeight")) - (await measure(cb4, "outerHeight"))).toBe(0);
	await expect.poll(async () => (await measure(btn1, "outerHeight")) - (await measure(btn2, "outerHeight"))).toBe(0);
	await expect.poll(async () => (await measure(btn2, "outerHeight")) - (await measure(btn3, "outerHeight"))).toBe(0);
	await expect.poll(async () => (await measure(btn3, "outerHeight")) - (await measure(btn4, "outerHeight"))).toBe(0);
	await expect.poll(async () => (await measure(i1, "outerHeight")) - (await measure(i2, "outerHeight"))).toBe(0);
	await expect.poll(async () => (await measure(i2, "outerHeight")) - (await measure(i3, "outerHeight"))).toBe(0);
	await expect.poll(async () => (await measure(i3, "outerHeight")) - (await measure(i4, "outerHeight"))).toBe(0);
});
