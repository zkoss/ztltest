import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1876988Test.scala.
test("B30-1876988", async ({ page }) => {
	await runZTL(
		`<zk>
			[ 1876988 ] Messagebox's button with wrong style in Opera. The confirm button in messagebox has wrong position
			in Opera.
			<button label="Question" width="100px">
				<attribute name="onClick">{
					Messagebox.show("Question is pressed. Are you sure?", "Question", Messagebox.OK | Messagebox.CANCEL, Messagebox.QUESTION);
				}</attribute>
			</button>
		</zk>`,
	);
	await page.locator("zk=.z-button").click();
	await expect(page.locator("zk=.z-messagebox-button:eq(0)")).toHaveText("OK"); // the message box's first button
});
