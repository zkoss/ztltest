import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2086093Test.scala.
test("B35-2086093", async ({ page }) => {
	await runZTL(
		`<!--
		Z30-listbox-0008.zul

		{{IS_NOTE
		Purpose:

		Description:

		History:
		Thu Oct 27 21:18:02 2005, Created by tomyeh
		}}IS_NOTE

		Copyright (C) 2005 Potix Corporation. All Rights Reserved.

		{{IS_RIGHT
		}}IS_RIGHT
		-->
		<zk>
			no metter click on checkbox, button or textbox. it should not show "selected" message below.
			<listbox onSelect='inf.appendChild(new Label("selected"))'>
				<listhead>
					<listheader label="Population"/>
					<listheader label="%"/>
				</listhead>
				<listitem value="A">
					<listcell><textbox id="t1" value="A. Graduate"/></listcell>
					<listcell label="20%"/>
				</listitem>
				<listitem value="B">
					<listcell><checkbox id="ch1" label="B. College"/></listcell>
					<listcell><button id="b1" label="23%"/></listcell>
				</listitem>
				<listitem value="C">
					<listcell label="C. High School"/>
					<listcell><textbox id="t2" cols="8" value="40%"/></listcell>
				</listitem>
			</listbox>

			<vlayout id="inf"/>
		</zk>`,
	);
	const selected = page.locator('zk=@label[value="selected"]');

	// click text1
	await page.locator("zk=$t1").click();

	await expect(selected).toBeHidden();

	// click text2
	await page.locator("zk=$t2").click();

	await expect(selected).toBeHidden();

	// click check
	// Marble draws its own box over the input, and the click lands on that box
	await page.locator("zk=$ch1").locator("zkn=real").click({ force: true }); // its input

	await expect(selected).toBeHidden();

	// click button
	await page.locator("zk=$b1").click();
	await waitResponse(); // the check below must see any select the click sends

	await expect(selected).toBeHidden();
});
