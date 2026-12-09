import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2972950Test.scala.
test("B50-2972950", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ul>
					<li>Click the add constraint button and that shall not have any JavaScript error</li>
					<li>Type -1 to the input box and press TAB. Then, an error message will show up</li>
				</ul>
			]]></html>
			<intbox id="intbox" />
			<button id="btn" label="add constraint"
				onClick="intbox.constraint = new SimpleConstraint(SimpleConstraint.NO_NEGATIVE)" />
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
	const intbox = page.locator("zk=$intbox");
	// type will blur the widget so dont need to press tab
	await intbox.pressSequentially("-1");
	await blurField(intbox);
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(1);
});
