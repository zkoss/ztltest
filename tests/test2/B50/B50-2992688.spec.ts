import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2992688Test.scala.
test("B50-2992688", async ({ page }) => {
	await runZTL(
		`<zk>
			<combobox id="cb" disabled="true"/>
		</zk>`,
	);
	await expect(page.locator("zk=$cb").locator("zkn=real")).toBeDisabled(); // its input
});
