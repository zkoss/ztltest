import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3284976Test.scala.
test("B50-3284976", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Type "1-2" in longbox and click on somewhere else. You should see an errorbox. If not, it is a bug.</li>
				</ol>
			]]></html>
			<longbox />
		</zk>`,
	);
	const lb = page.locator("zk=@longbox");
	await lb.pressSequentially("1-2");
	await blurField(lb);
	await expect(page.locator("zk=.z-errorbox")).toHaveCount(1);
});
