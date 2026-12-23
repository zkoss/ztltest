import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2630Test.scala.
test("B70-ZK-2630", async ({ page }) => {
	await runZTL();
	const closeIcon = page.locator("zk=.z-window-close");
	const caption = page.locator("zk=.z-caption-content");
	await expect
		.poll(
			async () => {
				const icon = (await closeIcon.boundingBox())!;
				const cap = (await caption.boundingBox())!;
				const topsApart = Math.abs(icon.y - cap.y);
				const middlesApart = Math.abs(icon.y + icon.height / 2 - (cap.y + cap.height / 2));
				return Math.min(topsApart, middlesApart);
			},
			{ message: "the close icon should line up with the caption at their tops or their middles" },
		)
		.toBeLessThanOrEqual(1);
});
