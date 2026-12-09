import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1899353Test.scala.
test("B30-1899353", async ({ page }) => {
	await runZTL(
		`<?component name="B1899353" macro-uri="B1899353.zul"
			class="B1899353"?>
		<zk>
			<zscript>
				public class B1899353 extends HtmlMacroComponent{
					public B1899353() {
						setMacroURI("/test2/B1899353.zul");
					}
				}
			</zscript>
			<window title="Test" border="normal">
				<attribute name="onCreate">
					B1899353 b = new B1899353();
					b.afterCompose();
					b.setParent(test1);
				</attribute>
				If you see this page, the bug is fixed.
				<vbox id="test1"/>
			</window>
		</zk>`,
	);
	// Test if vbox exists
	const b = page.locator("zk=$test1");

	// Assert
	await expect(b).toHaveCount(1);
});
