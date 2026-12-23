import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_ComboboxModelSelectionTest.scala.
test("Z60-ComboboxModelSelection", async ({ page }) => {
	await runZTL(`<include src="/bind/basic/comboboxmodelselection.zul"/>`);
	const combobox1 = page.locator("zk=$cb1");
	const combobox2 = page.locator("zk=$cb2");
	const input1 = combobox1.locator("zkn=real"); // its input
	const input2 = combobox2.locator("zkn=real"); // its input
	const msg = page.locator("zk=$msg");
	await expect(msg).toHaveText("");
	await evaluateWidget(combobox1, (w) => w.open()); // has to wait for open
	const items = combobox1.locator("zkn=pp").locator("zk=@comboitem"); // the items in its popup
	await evaluateWidget(combobox1, (w) => w.open()); // has to wait for open
	await waitResponse(); // the slide-down leaves no mark when it ends, and an item click during it can be lost
	await items.nth(1).click();
	await waitResponse(); // the checks below must see the reply
	await expect(input1).toHaveValue("B");
	await expect(input2).toHaveValue("A");
	await evaluateWidget(combobox1, (w) => w.open()); // has to wait for open
	await waitResponse(); // the slide-down leaves no mark when it ends, and an item click during it can be lost
	await items.nth(2).click();
	await waitResponse(); // the checks below must see the reply
	await expect(input1).toHaveValue("C");
	await expect(input2).toHaveValue("A");
	await page.locator("zk=$btn1").click();
	await expect(msg).toHaveText("reloaded");
	await expect(input1).toHaveValue("C");
	await expect(input2).toHaveValue("A");
	await page.locator("zk=$btn2").click();
	await expect(msg).toHaveText("selected");
	await expect(input1).toHaveValue("C");
	await expect(input2).toHaveValue("D");
});
