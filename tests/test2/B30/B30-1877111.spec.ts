import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1877111Test.scala.
test("B30-1877111", async ({ page }) => {
	await runZTL(
		`<zk>
			<html>
				<![CDATA[ <ol> <li>Type 12-13-98 in the first datebox</li>
				<li>Type TAB to move focus away</li> </ol> Then, an error
				message shall show up. However, no error message in the second
				one. ]]>
			</html>
			<hbox>
				lenient=false, MM.dd.yy:
				<datebox id="d" format="MM.dd.yy" lenient="false" />
			</hbox>
			<hbox>
				lenient=true, MM.dd.yy:
				<datebox id="d2" format="MM.dd.yy" lenient="true" />
			</hbox>
			<hbox>
				lenient=false, MMM d, yyyy:
				<datebox id="d3" format="MMM d, yyyy" lenient="false" />
			</hbox>
			<zscript>
				d.focus();
			</zscript>
		</zk>`,
	);
	const errorbox = page.locator("zk=.z-errorbox");
	const inp = page.locator("zk=.z-datebox:eq(0)").locator("zkn=real"); // the first Datebox's input
	await inp.pressSequentially("12-13-98");
	await inp.press("Tab");
	await expect(errorbox).toHaveCount(1);
	await errorbox.locator("zkn=cls").click(); // its close button
	await expect(inp).toBeFocused(); // the close's refocus of the first Datebox has arrived
	const inp1 = page.locator("zk=.z-datebox:eq(1)").locator("zkn=real"); // the second Datebox's input
	await inp1.pressSequentially("12-13-98");
	await inp1.press("Tab");
	const inp2 = page.locator("zk=.z-datebox:eq(2)").locator("zkn=real"); // the third Datebox's input
	await inp2.pressSequentially("12-13-98");
	await inp2.press("Tab");
	await expect(errorbox.first()).toBeAttached();
});
