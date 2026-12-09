import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F65/F65_ZK_1269Test.scala.
test("F65-ZK-1269", async ({ page }) => {
	await runZTL();
	// the first card, in page order, whose text contains the given text
	const inner = (text: string) => page.locator(`zk=.z-cardlayout-inner:contains(${text})`).first();

	// orient
	await page.locator("zk=.z-button:contains(change orient):eq(0)").click();
	await page.locator("zk=.z-button:contains(next):eq(0)").click();
	await waitResponse(); // its reply and the slide: a check polled meanwhile crashes Playwright's Firefox
	await expect(inner("10"), "should show component 10.").toHaveCSS("top", "0px");

	await page.locator("zk=.z-button:contains(previous):eq(0)").click();
	await waitResponse(); // its reply and the slide: a check polled meanwhile crashes Playwright's Firefox

	// append child
	const selectedInp = page.locator("zk=.z-hlayout:contains(Go)").locator("zk=.z-intbox");
	const insertInp = page.locator("zk=.z-hlayout:contains(insert)").locator("zk=.z-intbox");
	const removeInp = page.locator("zk=.z-hlayout:contains(Remove)").locator("zk=.z-intbox");
	const go = page.locator("zk=.z-button:contains(Go)");
	const add = page.locator("zk=.z-button:contains(Add)");
	const remove = page.locator("zk=.z-button:contains(Remove)");
	const show = page.locator("zk=.z-button:contains(show selected index)");
	const confirm = page.locator("zk=.z-messagebox-window .z-button:eq(0)"); // the alert's OK button

	const removeThen = async (nth: string, result: string) => {
		await removeInp.pressSequentially(nth);
		await blurField(removeInp);

		await remove.click();
		await waitResponse(); // the check below must see the reply
		await expect(inner(result), `should show component ${result}.`).toHaveCSS("top", "0px");

		// restore removeInp
		await removeInp.clear();
		await blurField(removeInp);
	};

	const showThen = async (result: string) => {
		await show.click();
		await expect(
			page.locator("zk=.z-messagebox-window .z-label"),
			`should show selected index ${result}.`,
		).toHaveText(result);

		// confirm
		await confirm.click();
		await expect(page.locator("zk=.z-messagebox-window")).toHaveCount(0); // the alert has closed
	};

	const selectThen = async (nth: string, result: string) => {
		await selectedInp.pressSequentially(nth);
		await blurField(selectedInp);

		await go.click();
		await waitResponse(); // the check below must see the reply
		await expect(inner(result), `should show component ${result}.`).toHaveCSS("top", "0px");

		// restore selectedInp
		await selectedInp.clear();
		await blurField(selectedInp);
	};

	await expect(inner("9"), "should show component 9.").toHaveCSS("top", "0px");
	await page.locator("zk=.z-button:contains(append component):eq(0)").click();

	await selectThen("11", "11");

	await selectThen("9", "9");

	await insertInp.pressSequentially("9");
	await add.click();

	await showThen("10");

	// restore
	await removeThen("12", "9");
	await removeThen("9", "10");
	await selectThen("9", "9");

	// remove child
	await removeThen("2", "10");

	await showThen("9");

	await removeThen("9", "9");

	await showThen("8");

	await selectThen("2", "3");

	await removeThen("7", "3");

	await selectThen("7", "9");

	await selectThen("0", "0");

	await removeThen("0", "1");

	await selectThen("6", "9");

	await removeThen("5", "9");

	await showThen("5");
});
