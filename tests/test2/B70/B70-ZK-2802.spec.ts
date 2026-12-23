import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2802Test.scala.
test("B70-ZK-2802", async ({ page }) => {
	await runZTL(`<include src="/test2/B70-ZK-2802.zul"/>`);
	const button = page.locator("zk=@toolbarbutton:first");
	const image = page.locator("zk=@toolbarbutton:first img");
	await expect
		.poll(async () => (await prop(image, "complete")) && (await prop(image, "naturalWidth")) > 0, {
			message: "the image should load",
		})
		.toBe(true);
	await expect
		.poll(
			async () => {
				const i = (await image.boundingBox())!;
				const b = (await button.boundingBox())!;
				return i.y >= b.y && i.y + i.height <= b.y + b.height && i.x >= b.x && i.x + i.width <= b.x + b.width;
			},
			{ message: "the toolbarbutton should show the whole image" },
		)
		.toBe(true);
	await expectEqual(prop(image, "width"), prop(image, "naturalWidth"), "the image should keep its own size");
	await expectEqual(prop(image, "height"), prop(image, "naturalHeight"), "the image should keep its own size");
});
