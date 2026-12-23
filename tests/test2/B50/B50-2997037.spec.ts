import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2997037Test.scala.
test("B50-2997037", async ({ page }) => {
	await runZTL(
		`<zk>
			<html>
				<![CDATA[
				<ol>
					<li>Press "setLong" button. You shall see 9223372036854775807 show in the longbox.</li>
					<li>In the longbox, change the last digit from 7 to 8, so the number become 9223372036854775808 and Tab away.</li>
					<li>You shall see pop errorbox "Out of range(-9223372036854775808 - 9223372036854775807)"</li>
					<li>In the longbox, add before the first digit with a negative sign, so the number become -9223372036854775808 and Tab away.</li>
					<li>You shall NOT see any errorbox</li>
					<li>In the longbox, change the last digit from 8 to 9, so the number become -9223372036854775809 and Tab away.</li>
					<li>You shall see pop errorbox "Out of range(-9223372036854775808 - 9223372036854775807)"</li>
					<li>done</li>
				</ol>
				]]>
			</html>
			<vbox>
				longbox:<longbox id="longbx" width="300px"/>
				<button id="btn" label="setLong" onClick="longbx.setValue(new Long(9223372036854775807L))"/>
			</vbox>
		</zk>`,
	);
	const longbx = page.locator("zk=$longbx");
	const longbox = page.locator("zk=.z-longbox");
	const errorbox = page.locator("zk=.z-errorbox");
	await page.locator("zk=$btn").click();
	await expect(longbox).toHaveValue("9223372036854775807");
	await longbx.fill("9223372036854775808");
	await blurField(longbx);
	await expect(errorbox).toBeVisible(); // the errorbox has opened
	await expect(longbox).toHaveValue("9223372036854775808");
	await expect(errorbox).toHaveCount(1);
	await longbx.fill("-9223372036854775808");
	await blurField(longbx);
	await waitResponse(); // the checks below must see the reply
	await expect(longbox).toHaveValue("-9223372036854775808");
	await expect(errorbox).toHaveCount(0);
	await longbx.fill("-9223372036854775809");
	await blurField(longbx);
	await expect(errorbox).toBeVisible(); // the errorbox has opened
	await expect(longbox).toHaveValue("-9223372036854775809");
	await expect(errorbox).toHaveCount(1);
});
