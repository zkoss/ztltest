import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3287082Test.scala.
test("B50-3287082", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Open the bandbox.</li>
					<li>Focus in the input of the paging.</li>
					<li>Remove "1", then type "2".</li>
					<li>"no fire" shall not become to "fire".</li>
				</ol>
			]]></html>
			<bandbox onChanging='msg.value = fire'>
				<bandpopup width="300px">
					<grid mold="paging" pageSize="3">
						<rows>
							<row forEach="1,1,1,1,1">
								<label value="item" />
							</row>
						</rows>
					</grid>
				</bandpopup>
			</bandbox>
			<label id="msg" value="no fire"/>
		</zk>`,
	);
	await page.locator("zk=@bandbox").locator("zkn=btn").click(); // its drop-down button
	const pagingInput = page.locator("zk=.z-paging-input");
	await pagingInput.pressSequentially("2");
	await blurField(pagingInput);
	await expect(page.locator("zk=@row")).toHaveCount(2); // the page change has arrived
	await expect(page.locator("zk=$msg")).toHaveText("no fire");
});
