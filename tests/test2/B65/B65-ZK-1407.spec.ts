import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1407Test.scala.
test("B65-ZK-1407", async ({ page }) => {
	await runZTL();
	const cbx = page.locator("zk=.z-combobox");
	const inp = cbx.locator("zkn=real"); // its input
	const yellow = "rgb(255, 255, 0)";
	const green = "rgb(0, 128, 0)";

	// 1. Combobox's initial background color is yellow.
	await expect(inp, "Combobox's initial background color is yellow").toHaveCSS("background-color", yellow);

	// 2. Click button to open dorp-down list, and Combobox's background color will transform to green.
	await cbx.locator("zkn=btn").click(); // its drop-down button
	await expect(inp, "Combobox's initial background color is green").toHaveCSS("background-color", green);

	// 3. Select a item, and then Combobox's background color must be still green.
	await page.locator("zk=@comboitem").first().click(); // "item 1"
	await expect(inp, "Combobox's initial background color is green").toHaveCSS("background-color", green);
});
