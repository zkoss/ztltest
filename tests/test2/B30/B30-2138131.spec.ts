import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2138131Test.scala.
test("B30-2138131", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				//@DECLARATION
				public class MyComposer extends org.zkoss.zk.ui.util.GenericForwardComposer {
					public void onClick$btn() {
						alert("Hi! w2.");
					}
				}
			]]>
				MyComposer mycomp = new MyComposer();
			</zscript>
			<html><![CDATA[
				<p>Load this page and there is no exception message, then it is correct.</p>
			]]>
			</html>
			<window title="ztl" id="w2" apply="\${mycomp}">
				<label value="Hello! GenericForwardComposer"/>
			</window>
		</zk>`,
	);
	await expect(page.locator('zk=@window:not(@window[title="ztl"])')).toHaveCount(0);
});
