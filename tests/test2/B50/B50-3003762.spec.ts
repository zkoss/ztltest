import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3003762Test.scala.
test("B50-3003762", async ({ page }) => {
	await runZTL(
		`<vbox width="100%" align="stretch">
			ZK Online Survey
			<textbox value="Jerry" id="tb" width="150px" onBlur="text.value = self.value; Thread.sleep(200);"/>
			<radiogroup id="radio1" onCheck="choice.value = self.selectedItem.label">
				<grid>
					<rows>
						<row>
							<cell colspan="5">
								Which one area would you like ZK to improve upon?
							</cell></row>
						<row>
							<radio id="r1" label="IDE Support" />
							<radio label="Bug Fixing" />
							<radio label="Performance" />
							<radio label="Backward Compatibility" />
							<radio label="Offline Functionality" />
						</row>
					</rows>
				</grid>
			</radiogroup>
			<hbox>
				You have selected :
				<label id="text" />
				<label id="choice" />
			</hbox>
		</vbox>`,
	);
	const tb = page.locator("zk=$tb");
	await tb.focus();
	await blurField(tb);
	await page.locator("zk=$r1").locator("zkn=cnt").click(); // its label
	await expect(page.locator("zk=$text")).toHaveText("Jerry");
	await expect(page.locator("zk=$choice")).toHaveText("IDE Support");
});
