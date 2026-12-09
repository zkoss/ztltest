import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1819264Test.scala.
test("B30-1819264", async ({ page }) => {
	await runZTL(
		`<borderlayout height="300px">
			<center autoscroll="true">
				<div height="500px">
					Please focus in the textbox, then focus out, and then when
					you scroll up/down the scroll bar, the error box should be
					moved according to the textbox.
					<separator />
					<textbox id="tb" value="show Error" constraint="/.+@.+\\.[a-z]+/" />
				</div>
			</center>
		</borderlayout>`,
	);
	const tb = page.locator("zk=$tb");
	const center = page.locator("zk=.z-center");
	const errorbox = page.locator("zk=@errorbox");
	await tb.focus();
	await blurField(tb);
	await expect(errorbox).toHaveCount(1);
	await expect(errorbox).toBeVisible(); // the error box has opened
	const beforeTop = parseInt(await prop(errorbox, "style.top"));
	await verScroll(center, 5);
	await expectEqualWithin(measure(tb, "offsetTop"), measure(errorbox, "offsetTop"), 1);
	await verScroll(center, 0);
	await expect
		.poll(async () => {
			const afterTop = parseInt(await prop(errorbox, "style.top"));
			return Math.abs(beforeTop - afterTop);
		})
		.toBeLessThanOrEqual(1);
});
