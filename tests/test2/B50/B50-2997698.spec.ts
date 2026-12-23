import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2997698Test.scala.
test("B50-2997698", async ({ page }) => {
	await runZTL(
		`<window title="Decimalbox Test" border="normal" width="500px">
			<html>
				<![CDATA[
				<ol>
					<li>If you see the numbers before the textbox are the same of in the textbox, then it is OK.</li>
					<li>Otherwise, it is a bug</li>
				</ol>
				]]>
			</html>
			<hbox>% 1,235<decimalbox format="'%' #,##0" value="1234.56"/></hbox>
			<hbox>% 1,235<decimalbox format="% #,##0" value="12.3456"/></hbox>
			<hbox># 1,234.6<decimalbox format="'#' #,##0.0" value="1234.56"/></hbox>
		</window>`,
	);
	// strange, the result is different between FF and selenium started FF
	await expect(page.locator("zk=@window @decimalbox:eq(0)")).toHaveValue("% 1,235");
	await expect(page.locator("zk=@window @decimalbox:eq(1)")).toHaveValue("% 1,235");
	await expect(page.locator("zk=@window @decimalbox:eq(2)")).toHaveValue("# 1,234.6");
});
