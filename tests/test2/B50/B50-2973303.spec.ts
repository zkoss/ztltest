import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2973303Test.scala.
test("B50-2973303", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ul>
					<li>You see see nothing shown in the following listbox</li>
				</ul>
			]]></html>
			<listbox id="listbox" mold="select" rows="1">
				<listitem label="A" />
				<listitem label="B" />
				<listitem label="C" />
			</listbox>
		</zk>`,
	);
	await expect(page.locator("zk=$listbox")).toHaveValue("");
});
