import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_501Test.scala.
test("F60-ZK-501", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript>
				session.setAttribute(org.zkoss.web.Attributes.PREFERRED_LOCALE, new Locale("en_US"));
			</zscript>
			<html><![CDATA[
				<ul>
					<li>Click the Test button to open a message box.</li>
					<li>Then, you shall see the first button is labelled as "Yes, it is correct", and the second button is "No"</li>
				</ul>
			]]></html>

			<button label="Test" id="btn"
				onClick='Messagebox.show("Yes and No", "Test",
					new Messagebox.Button[] {Messagebox.Button.YES, Messagebox.Button.NO},
					new String[] {"Yes, it is correct"},
					Messagebox.INFORMATION, null, null)'/>

		</zk>`,
	);
	await page.locator("zk=$btn").click();
	const messagebox = page.locator("zk=.z-messagebox-window");
	const msgBtnOne = messagebox.locator("zk=.z-button:contains(Yes, it is correct)");
	const msgBtnTwo = messagebox.locator("zk=.z-button:contains(No)");
	const message =
		'you shall see the first button is labelled as "Yes, it is correct", and the second button is "No"';
	await expect(msgBtnOne, message).toHaveCount(1);
	await expect(msgBtnTwo, message).toHaveCount(1);
	await expect
		.poll(async () => (await measure(msgBtnOne, "offsetLeft")) < (await measure(msgBtnTwo, "offsetLeft")), {
			message,
		})
		.toBe(true);
});
