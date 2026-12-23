import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3051_2Test.scala.
test("B80-ZK-3051-2", async ({ page }) => {
	await runZTL();
	await windowResizeTo(250, 200);

	const item = page.locator("zk=.z-combobox-button"); // the Combobox's drop-down button
	await item.click();

	await waitResponse(); // the slide-down leaves no mark when it ends, and the measures below need it done

	const input = page.locator("zk=.z-combobox");
	const popup = page.locator("zk=.z-combobox-popup");

	await expect
		.poll(async () => {
			const ppLeft = await measure(popup, "offsetLeft");
			const ppTop = await measure(popup, "offsetTop");
			const ppHeight = await measure(popup, "outerHeight");
			const ppWidth = await measure(popup, "outerWidth");
			const inpLeft = await measure(input, "offsetLeft");
			const inpTop = await measure(input, "offsetTop");
			const inpHeight = await measure(input, "outerHeight");
			const inpWidth = await measure(input, "outerWidth");

			return (
				(ppLeft > inpLeft - ppWidth && ppLeft < inpLeft + inpWidth) &&
				(ppTop > inpTop - ppHeight && ppTop < inpTop + inpHeight)
			);
		})
		.toBe(false);
});
