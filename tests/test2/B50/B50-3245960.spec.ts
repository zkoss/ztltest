import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3245960Test.scala.
test("B50-3245960", async ({ page }) => {
	await runZTL(
		`<zk xmlns:h="xhtml">
			<html><![CDATA[
				<ol>
					<li>You should see only "text" in the textarea, otherwise it is a bug.</li>
				</ol>
			]]></html>
			<h:textarea>text</h:textarea>
		</zk>`,
	);
	await expect(page.locator("zk=textarea")).toHaveText("text");
});
