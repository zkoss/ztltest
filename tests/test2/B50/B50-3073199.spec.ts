import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3073199Test.scala.
test("B50-3073199", async ({ page }) => {
	await runZTL(
		`<?page title="test" contentType="text/html;charset=UTF-8"?>
		<zk>
			<html><![CDATA[
				Click header <b>"first"</b> some times, it is OK if here shows no error messages.
			]]></html>
			<window border="none" height="100%">
				<grid>
					<columns>
						<column label="first" sort="auto" />
						<column label="teine veerg" />
					</columns>
					<rows>
						<row>
							<label value="first first" />
							<label value="first second" />
						</row>
						<row visible="false">
							<label value="second first" />
							<label value="second second" />
						</row>
						<row>
							<label value="third first" />
							<label value="third second" />
						</row>
					</rows>
				</grid>
			</window>
		</zk>`,
	);
	const first = page.locator("zk=@column").nth(0); // the column "first"
	await first.click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
