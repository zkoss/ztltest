import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_1583Test.scala.
test("F60-ZK-1583", async ({ page }) => {
	await runZTL();
	const posList = [
		"before_start",
		"before_center",
		"before_end",
		"after_start",
		"after_center",
		"after_end",
		"start_before",
		"start_center",
		"start_after",
		"end_before",
		"end_center",
		"end_after",
	];
	let index = 0;
	for (const pos of posList) {
		await page.locator('zk=.z-radio input[value="' + pos + '"]').click();
		const statusList = ["info", "warning", "error"];
		const colorList = ["green", "yellow", "red"];
		for (let i = 0; i <= 2; i++) {
			await page.locator("zk=.z-button:contains(" + statusList[i] + ")").click();
			await waitResponse(); // the reads below must see the reply's notification shown and the last one faded out
			const div = page.locator("zk=div[style*=" + colorList[i] + "]");
			const pointer = page.locator("zk=.z-notification-pointer");
			const divLeftMid = (await measure(div, "offsetLeft")) + 0.5 * (await measure(div, "width"));
			const pointerLeftMid = (await measure(pointer, "offsetLeft")) + 0.5 * (await measure(pointer, "width"));
			const divTopMid = (await measure(div, "offsetTop")) + 0.5 * (await measure(div, "height"));
			const pointerTopMid = (await measure(pointer, "offsetTop")) + 0.5 * (await measure(pointer, "height"));
			let msg = ">>>" + pos + ":" + statusList[i] + ", ";
			if (index < 6) {
				msg =
					msg + divLeftMid + ", " + pointerLeftMid + ". Should see the ARROW of notification point to center";
				expect(Math.abs(divLeftMid - pointerLeftMid), msg).toBeLessThan(11);
			} else {
				msg =
					msg + divTopMid + ", " + pointerTopMid + ". Should see the ARROW of notification point to center";
				expect(Math.abs(divTopMid - pointerTopMid), msg).toBeLessThan(11);
			}
		}
		index += 1;
	}
});
