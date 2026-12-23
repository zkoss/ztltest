import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_726Test.scala.
test("B60-ZK-726", async ({ page }) => {
	await runZTL();
	const div = page.locator("zk=.z-apply-mask"); // the busy mask over the Dummy Div
	const loading = page.locator("zk=.z-apply-loading"); // its loading sign

	await expect
		.poll(async () => (await measure(div, "offsetLeft")) <= (await measure(loading, "offsetLeft")))
		.toBe(true);
	await expect
		.poll(async () => (await measure(div, "offsetTop")) <= (await measure(loading, "offsetTop")))
		.toBe(true);
	await expect
		.poll(
			async () =>
				(await measure(loading, "offsetLeft")) + (await measure(loading, "width")) <=
				(await measure(div, "offsetLeft")) + (await measure(div, "width")),
		)
		.toBe(true);
	await expect
		.poll(
			async () =>
				(await measure(loading, "offsetTop")) + (await measure(loading, "height")) <=
				(await measure(div, "offsetTop")) + (await measure(div, "height")),
		)
		.toBe(true);
});
