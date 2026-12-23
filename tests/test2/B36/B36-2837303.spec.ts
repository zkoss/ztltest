import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2837303Test.scala.
test("B36-2837303", async ({ page }) => {
	await runZTL(
		`<zk>
			You should see the height of the progressmeter is 10px height.
			<progressmeter height="10px"  width="95%" value="50" />
			For example, The bottom progressmeter is bigger than 10px height.
			<progressmeter width="95%" value="50" />
		</zk>`,
	);
	const shortMeter = page.locator("zk=@progressmeter:eq(0)");
	const fill = shortMeter.locator("zk=.z-progressmeter-image");
	await expect(measure(shortMeter, "outerHeight")).toBe(10);
	await expect
		.poll(
			async () => {
				const overflowY = await css(shortMeter, "overflow-y");
				const fillBox = (await fill.boundingBox())!;
				const meterBox = (await shortMeter.boundingBox())!;
				return overflowY !== "visible" || fillBox.y + fillBox.height <= meterBox.y + meterBox.height;
			},
			{ message: "the 10px progressmeter should show its fill only inside its height" },
		)
		.toBe(true);
	if ((await themeName()) === "iceblue") {
		await expect(
			prop(page.locator("zk=@progressmeter:eq(1)"), "offsetHeight"),
			"under IceBlue the default progressmeter should be taller than 10px",
		).toBeGreaterThan(10);
	}
});
