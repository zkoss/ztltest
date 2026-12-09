import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_577Test.scala.
test("B50-ZK-577", async ({ page }) => {
	await runZTL();
	const dbx = page.locator("zk=$dbx");
	const btn1 = page.locator("zk=$btn1");
	const btn2 = page.locator("zk=$btn2");
	await expect
		.poll(
			async () => {
				const dbxTop = await measure(dbx, "offsetTop");
				const btn1Top = await measure(btn1, "offsetTop");
				return Math.abs(btn1Top - dbxTop);
			},
			{ message: "The top of datebox and button 1 should almost the same" },
		)
		.toBeLessThanOrEqual(10);
	await expect
		.poll(
			async () => {
				const dbxTop = await measure(dbx, "offsetTop");
				const btn2Top = await measure(btn2, "offsetTop");
				return Math.abs(btn2Top - dbxTop);
			},
			{ message: "The top of datebox and button 2 should almost the same" },
		)
		.toBeLessThanOrEqual(10);
	await expect
		.poll(
			async () => {
				const dbxLeft = await measure(dbx, "offsetLeft");
				const btn1Left = await measure(btn1, "offsetLeft");
				const dbxWidth = await measure(dbx, "outerWidth");
				return btn1Left >= dbxLeft + dbxWidth;
			},
			{ message: "The left of button 1 should larger then the right of datebox" },
		)
		.toBe(true);
	await expect
		.poll(
			async () => {
				const btn1Left = await measure(btn1, "offsetLeft");
				const btn2Left = await measure(btn2, "offsetLeft");
				const btn1Width = await measure(btn1, "outerWidth");
				return btn2Left >= btn1Left + btn1Width;
			},
			{ message: "The left of button 2 should larger then the right of button 1" },
		)
		.toBe(true);
});
