import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1854571Test.scala.
test("B30-1854571", async ({ page }) => {
	await runZTL(
		`<zk>
			<window id="myWin" title="Messagebox demo" border="normal">
				First, click the Test button. After four seconds, a message box appears.
				Then, you shall be able to close the message box by clicking the button.
				However, in 3.0.1, you have to click twice.
				<button id="myBtn" label="Test" width="100px">
					<attribute name="onClick">{
						Thread.sleep(4000);
						alert("See if you can close it in only click");
					}</attribute>
				</button>
			</window>
		</zk>`,
	);
	const highlighted = page.locator("zk=.z-window-highlighted");
	await page.locator("zk=$myBtn").click();
	await expect(highlighted).toHaveCount(1, { timeout: 4_000 + 2_000 });
	await page.locator("zk=.z-messagebox-window").locator("zkn=close").click(); // the message box's close button
	await expect(highlighted).toHaveCount(0);
});
