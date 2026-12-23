import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1852Test.scala.
test("B65-ZK-1852", async ({ page }) => {
	await runZTL(
		`<window>
			Click the button, should show "".
			<separator/>
			<button label="Click">
				<attribute name="onClick"><![CDATA[
					Locale locale = org.zkoss.util.Locales.getLocale("zh_TW");
					session.setAttribute(org.zkoss.web.Attributes.PREFERRED_LOCALE, locale);
					execution.sendRedirect(null);
				]]></attribute>
			</button>
			<script><![CDATA[
				zk.log(jq(".z-temp .z-loading-indicator").text());
			]]></script>
		</window>`,
	);
	// the button's redirect reloads the page: read the log after that, not during it
	const reloaded = page.waitForEvent("load");
	await page.locator("zk=.z-button").first().click(); // the Click button, not the log's X
	await reloaded;
	const log = getZKLog();
	await expect(log, "should show ''.").toContain("");
});
