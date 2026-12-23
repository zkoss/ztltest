import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2349456Test.scala.
test("B35-2349456", async ({ page }) => {
	await runZTL();
	const a = page.locator("zk=$list").locator("zkn=a"); // the Listbox's keyboard focus anchor
	// Click on first element of the list to verify later the final selected item
	await page.locator("zk=.z-listitem:contains(option 0)").click();
	await waitResponse(); // the keys must come after its reply: the Listbox ignores keys while a request is pending
	await a.focus();
	await a.press("ArrowDown");
	await waitResponse(); // the next key must come after its reply: the Listbox ignores keys while a request is pending
	// Press the DOWN key
	await a.press("ArrowDown");
	await waitResponse(); // the next key must come after its reply: the Listbox ignores keys while a request is pending
	// Press the DOWN key
	await a.press("ArrowDown");
	await waitResponse(); // the next key must come after its reply: the Listbox ignores keys while a request is pending
	// Press the DOWN key
	await a.press("ArrowDown");
	await waitResponse(); // the next key must come after its reply: the Listbox ignores keys while a request is pending
	// Press the UP key
	await a.press("ArrowUp");
	await waitResponse(); // the next key must come after its reply: the Listbox ignores keys while a request is pending
	// Press the UP key
	await a.press("ArrowUp");
	// After DOWN+DOWN+DOWN+UP+UP the selected item should be "Option 2"
	await expect(page.locator("zk=.z-listitem-selected"), "The selected item should be 'option 2'").toContainText(
		"option 2",
	);
});
