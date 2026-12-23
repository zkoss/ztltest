import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1920751Test.scala.
test("B30-1920751", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:p>Please type the word "s" into the input element, and then press the "Down" button, and the item "Cool!" should be shown.</n:p>
			<combobox id="cb1" constraint="strict">
				<comboitem label="Simple and Rich" disabled="true"/>
				<comboitem label="Cool!"/>
				<comboitem label="Thumbs Up!" disabled="true"/>
				<comboitem label="ZK Best!"/>
				<comboitem label="ZK Best1 ! " disabled="true"/>
			</combobox>
		</zk>`,
	);
	const real = page.locator("zk=$cb1").locator("zkn=real"); // its input
	await real.click();
	await real.press("ArrowDown");
	await expect(real).toHaveValue("Cool!");
});
