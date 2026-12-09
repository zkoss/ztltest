import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_3141Test.scala.
test("B80-ZK-3141", async ({ page }) => {
	await runZTL();
	const t = page.locator("zk=@textbox");
	const popupMode = page.locator("zk=@button:eq(0)"); // "change mode - popup"
	const overlappedMode = page.locator("zk=@button:eq(1)"); // "change mode - overlapped"
	const changePosition = page.locator("zk=@button:eq(2)"); // "change position"
	const chkpos = async () => {
		const pointer = page.locator("zk=.z-errorbox-pointer:visible");

		const tbMidX = (await measure(t, "offsetLeft")) + (await measure(t, "outerWidth")) / 2;
		const ptrMidX = (await measure(pointer, "offsetLeft")) + (await measure(pointer, "outerWidth")) / 2;
		const tbWidthTol = (await measure(t, "outerWidth")) / 2 + 5;

		const tbMidY = (await measure(t, "offsetTop")) + (await measure(t, "outerHeight")) / 2;
		const ptrMidY = (await measure(pointer, "offsetTop")) + (await measure(pointer, "outerHeight")) / 2;
		const tbHeightTol = (await measure(t, "outerHeight")) / 2 + 5;

		await expectEqualWithin(tbMidY, ptrMidY, tbHeightTol);
		await expectEqualWithin(tbMidX, ptrMidX, tbWidthTol);
	};

	await t.focus();
	await blurField(t);
	await expect(page.locator("zk=.z-errorbox")).toBeVisible();
	await chkpos();

	await popupMode.click();
	await waitResponse(); // the errorbox follows the window after the reply, and the measures below need it done
	await chkpos();

	await overlappedMode.click();
	await waitResponse(); // the errorbox follows the window after the reply, and the measures below need it done
	await chkpos();

	await changePosition.click();
	await waitResponse(); // the errorbox follows the window after the reply, and the measures below need it done
	await chkpos();

	await popupMode.click();
	await waitResponse(); // the drag below needs the window in its new mode
	const hd = page.locator("zk=.z-window-header");
	await dragdropTo(hd, { x: 10, y: 10 }, { x: 30, y: 30 });
	await waitResponse(); // the errorbox follows the window after the drag, and the measures below need it done
	await chkpos();
});
