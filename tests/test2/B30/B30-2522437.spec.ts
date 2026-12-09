import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2522437Test.scala.
test("B30-2522437", async ({ page }) => {
	await runZTL(
		`<borderlayout>
			<center>
				<div>
					<button label='Click Me' onClick='self.desktop.invalidate()'/>
					and you shall see this page remains the same
				</div>
			</center>
		</borderlayout>`,
	);
	const body = page.locator("body");
	// Record the html of the page
	const contentBefore = await prop(body, "textContent");

	// Click on the button
	await page.locator("zk=@button").click();
	await waitResponse(); // the check below must see the reply

	// Record again the html

	// Verify that all is the same
	await expect(prop(body, "textContent"), "The html content should not be changed").toBe(contentBefore);
});
