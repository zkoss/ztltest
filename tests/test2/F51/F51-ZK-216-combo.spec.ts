import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F51/F51_ZK_216_comboTest.scala.
test("F51-ZK-216-combo", async ({ page }) => {
	await runZTL(
		`<window>
			<html><![CDATA[
				<ul><li>Click the dropdown, you shall three items: "Apple: 10kg", "Orange: 20kg" and "Mango: 12kg"</li></ul>
			]]></html>
			<zscript>
				ListModel infos = new ListModelArray(
					new String[][] {
						{"Apple", "10kg"},
						{"Orange", "20kg"},
						{"Mango", "12kg"}
					});
			</zscript>
			<combobox id="cbx" model="\${infos}">
				<template name="model">
					<comboitem label="\${each[0]}: \${each[1]}"/>
				</template>
			</combobox>
		</window>`,
	);
	await page.locator("zk=$cbx").locator("zkn=btn").click(); // its drop-down button
	const apple = page.locator("zk=.z-comboitem:contains(Apple)");
	await expect(apple, "Has item Apple: 10kg").toHaveCount(1);
	await expect(apple.locator("zk=.z-comboitem-text:contains(10kg)"), "Has item Apple: 10kg").toHaveCount(1);
	const orange = page.locator("zk=.z-comboitem:contains(Orange)");
	await expect(orange, "Has item Orange: 20kg").toHaveCount(1);
	await expect(orange.locator("zk=.z-comboitem-text:contains(20kg)"), "Has item Orange: 20kg").toHaveCount(1);
	const mango = page.locator("zk=.z-comboitem:contains(Mango)");
	await expect(mango, "Has item Mango: 12kg").toHaveCount(1);
	await expect(mango.locator("zk=.z-comboitem-text:contains(12kg)"), "Has item Mango: 12kg").toHaveCount(1);
});
