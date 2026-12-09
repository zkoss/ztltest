import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2919202Test.scala.
test("B50-2919202", async ({ page }) => {
	await runZTL(
		`<vbox>
			<html><![CDATA[
				Test listbox + constraint:
				<ul>
					<li>Click show, then an error box shall be shown beside the listbox</li>
					<li>Click close, then the box shall disappear</li>
					<li>Click show again, and click toggle several times to see if
					the box shows and disappears with the listbox</li>
				</ul>
			]]></html>
			<listbox id="mylistbox" rows="1" mold="select">
				<listitem label="Inbox"/>
				<listitem label="Received"/>
				<listitem label="Draft"/>
			</listbox>
			<button id="show" label="show" onClick='throw new WrongValueException(mylistbox,
				"error")'/>
			<button id="close" label="close" onClick="Clients.clearWrongValue(mylistbox)"/>
			<button id="toggle" label="toggle" onClick="mylistbox.visible = !mylistbox.visible"/>
		</vbox>`,
	);
	const show = page.locator("zk=$show");
	const close = page.locator("zk=$close");
	const toggle = page.locator("zk=$toggle");
	const errorbox = page.locator("zk=.z-errorbox");
	const select = page.locator("zk=@select");
	await expect(page.locator("zk=@select > option ").first()).toBeAttached();
	await show.click();
	await expect(errorbox).toHaveCount(1);
	await close.click();
	await expect(errorbox).toHaveCount(0);
	await show.click();
	await toggle.click();
	await expect(select).toBeHidden(); // the click's change has arrived
	await close.click(); // errorbox cant be hidden in simulate env
	await expect(errorbox).toHaveCount(0);
	await expect(select).toBeHidden();
	await toggle.click();
	await expect(select).toBeVisible();
});
