import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2473Test.scala.
test("B70-ZK-2473", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
		According to zhtml's lang.xml, it can recognize zhtml, htm, html, and xhtml file type.
		So the include component should be instant mode for this case.
	</label>
			<include src="/test2/B70-ZK-2473_include.xhtml" />
		</zk>`,
	);
	const label = page.locator("zk=label > span").first(); // the included page's label
	await expect(label).toContainText("Included content");
});
