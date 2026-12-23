import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z30/Z30_grid_0012Test.scala.
test("Z30-grid-0012", async ({ page }) => {
	await runZTL(
		`<window title="test row height">
			<grid width="400px">
				<rows>
					<row height="50px">1, height = 50px</row>
					<row height="100px">2, height = 100px</row>
					<row>3</row>
					<row>4</row>
					<row>5</row>
					<row>6</row>
					<row>7</row>
					<row>8</row>
					<row>9</row>
					<row>10</row>
				</rows>
			</grid>
		</window>`,
	);
	const rows = page.locator("zk=@row");
	const unsizedRowHeight = (await rows.nth(2).boundingBox())!.height;
	await expect
		.poll(
			async () => {
				const height = (await rows.nth(0).boundingBox())!.height;
				return height >= Math.max(50, unsizedRowHeight - 1) && height <= Math.max(50, unsizedRowHeight);
			},
			{
				message:
					"a row with height 50px should be 50px tall, or as tall as a row without a height if that is taller",
			},
		)
		.toBe(true);
	await expect(measure(rows.nth(0), "outerHeight")).not.toBe(51);
	await expect
		.poll(async () => (await rows.nth(1).boundingBox())!.height, {
			message: "a row with height 100px should be 100px tall",
		})
		.toBe(100);
	await expect(measure(rows.nth(1), "outerHeight")).not.toBe(101);
});
