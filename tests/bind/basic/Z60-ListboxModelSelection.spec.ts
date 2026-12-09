import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/bind/basic/Z60_ListboxModelSelectionTest.scala.
test("Z60-ListboxModelSelection", async ({ page }) => {
	await runZTL(`<include src="/bind/basic/listboxmodel.zul"/>`);
	const msg = page.locator("zk=$msg");
	const outerbox = page.locator("zk=$outerbox");
	let outeritems = firstChild(outerbox); // include header
	outeritems = nextSibling(outeritems); // don't care header
	let outeritem = nextSibling(outeritems); // select 2nd
	// click on listitem is not work if it has listbox inside, (it will click on the inside listbox)
	await firstChild(outeritem).click({ position: { x: 2, y: 2 } });
	await waitResponse(); // the checks below must see the reply
	await expect(firstChild(outeritem)).toHaveText("1");
	await expect(msg).toHaveText("");
	await page.locator("zk=$btn1").click();
	await expect(msg).toHaveText("reloaded"); // the click's change has arrived
	outeritems = firstChild(outerbox); // include header
	outeritems = nextSibling(outeritems); // don't care header
	outeritem = nextSibling(outeritems); // select 2nd
	await expect(outeritem).toContainClass("z-listitem-selected");
	await expect(msg).toHaveText("reloaded");
});
