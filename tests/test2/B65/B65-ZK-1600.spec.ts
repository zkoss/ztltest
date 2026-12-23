import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1600Test.scala.
test("B65-ZK-1600", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				type '123' in datebox, then click outside, you should see the err msg 'Vous devez spécifier une date. Format:'
			</div>
			<zscript><![CDATA[
				import java.util.Locale;
				import org.zkoss.web.Attributes;
				import org.zkoss.zk.ui.Sessions;
				import org.zkoss.util.Locales;
				import org.zkoss.zk.ui.util.Clients;

				Locale locale = new Locale("fr","FR");
				Sessions.getCurrent().setAttribute(Attributes.PREFERRED_LOCALE, locale);
				Clients.reloadMessages(locale);
				Locales.setThreadLocal(locale);
			]]></zscript>
			<datebox />
		</zk>`,
	);
	const datebox = page.locator("zk=.z-datebox").locator("zkn=real"); // its input
	await datebox.pressSequentially("123");
	await blurField(datebox);

	await expect(
		page.locator("zk=.z-errorbox-content"),
		"should see error message 'Vous devez spécifier une date.' .",
	).toContainText("cifier une date.");
});
