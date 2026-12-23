import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3766Test.scala.
test("B85-ZK-3766", async ({ page }) => {
	await runZTL();
	const bandbox = page.locator("zk=$target");
	await bandbox.locator("zk=a").click(); // its drop-down button

	await expect
		.poll(
			async () => {
				const ppLeft = await measure(page.locator("zk=.z-bandbox-popup.z-bandbox-open:visible"), "offsetLeft");
				const bbLeft = await measure(bandbox, "offsetLeft");
				const delta = ppLeft - bbLeft;
				return delta < -5;
			},
			{ message: "The popup should be positioned after_end, not after_start." },
		)
		.toBe(true);
});
