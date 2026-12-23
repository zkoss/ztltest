import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_436Test.scala.
test("B50-ZK-436", async ({ page }) => {
	await runZTL();
	await expect
		.poll(
			async () => {
				const bodyHTML: string = await prop(page.locator("body"), "innerHTML");
				const first = bodyHTML.indexOf("false");
				const last = bodyHTML.lastIndexOf("false");
				const first2 = bodyHTML.indexOf('"false"');
				return first == last && first - first2 == 1;
			},
			{ message: 'the only "false" should be the one in description' },
		)
		.toBe(true);
});
