import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F30/F30_1843802Test.scala.
test("F30-1843802", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:h2>[ 1843802 ] Comboitem supports the disabled property</n:h2>
			<n:ol>
				<n:li>You should not select the disabled item.</n:li>
				<n:li>Even you key the value of disabled item, you still can not selected on it, try typing "Simple and Rich" and you will get a error.</n:li>
			</n:ol>
			<button label="show selected" onClick='lb.value = cb1.selectedIndex' />
			<combobox id="cb" constraint="strict">
				<comboitem label="item1" disabled="true"/>
				<comboitem label="item2"/>
				<comboitem label="item3" disabled="true"/>
				<comboitem label="item4" />
			</combobox>
			<label id="lb" />
		</zk>`,
	);
	const cb = page.locator("zk=$cb");
	const pp = page.locator("zk=.z-combobox").locator("zkn=pp"); // its popup
	const real = cb.locator("zkn=real"); // its input
	await expect(pp).toBeHidden();
	await cb.locator("zkn=btn").click(); // its drop-down button
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await expect(pp).toBeVisible();
	await page.locator("zk=@comboitem").nth(0).click(); // disabled comboitem, shall do nothing
	await expect(real).toHaveValue("");
	await expect(pp).toBeVisible(); // popup shall still be open
	await page.locator("zk=@comboitem").nth(1).click();
	await expect(real).toHaveValue("item2");
	await expect(pp).toBeHidden();
	await real.pressSequentially("item1");
	await blurField(real);
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(1);
});
