import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3259479Test.scala.
test("B50-3259479", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ul>
					<li>You shall see HelloZK below.</li>
				</ul>
			]]></html>
			<zscript>
				List list = new ArrayList();
				list.add("Hello");
				list.add("ZK");
			</zscript>
			<div>
				<label forEach="\${list}">
					<zscript>
						self.setValue(each);
					</zscript>
				</label>
			</div>
		</zk>`,
	);
	await expect(page.locator("zk=@label")).toHaveText(["Hello", "ZK"]);
});
