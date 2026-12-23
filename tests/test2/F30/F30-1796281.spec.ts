import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F30/F30_1796281Test.scala.
test("F30-1796281", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>[ 1796281 ] Improve Working with Combobox. Both setSelectedItem(Comboitem item) and setSelectedIndex(int jsel) are
				supported.</n:p>
			<n:ol>
				<n:li>click selectedItem , then combobox will sets the selectItem to "Cool!"</n:li>
				<n:li>click selectedIndex, then combobox will sets the selectItem to "Thumbs Up!"</n:li>
			</n:ol>
			<combobox id="cbbox">
				<comboitem label="Apple" />
				<comboitem label="Grape" />
				<comboitem id="c" label="Cool!" />
				<comboitem label="Simple and Rich" />
				<comboitem label="Thumbs Up!" />
			</combobox>
			<button id="btn1" label="selectedItem = Cool!" onClick="cbbox.selectedItem = c"/>
			<button id="btn2" label="selectedIndex = 4" onClick="cbbox.selectedIndex = 4"/>
		</zk>`,
	);
	const real = page.locator("zk=$cbbox").locator("zkn=real"); // its input
	await expect(real).toHaveValue("");
	await page.locator("zk=$btn1").click();
	await expect(real).toHaveValue("Cool!");
	await page.locator("zk=$btn2").click();
	await expect(real).toHaveValue("Thumbs Up!");
});
