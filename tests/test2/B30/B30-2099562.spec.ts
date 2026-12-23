import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2099562Test.scala.
test("B30-2099562", async ({ page }) => {
	await runZTL(
		`<zk>
			If you can see the height of the progressmeter (not only 1px) in Opera, that is correct.
			<progressmeter width="100px" id="pm" value="0"/>
		</zk>`,
	);
	await expect(
		measure(page.locator("zk=@progressmeter"), "innerHeight"),
		"the progressmeter at 0 should not be flattened",
	).toBeGreaterThan(0);
});
