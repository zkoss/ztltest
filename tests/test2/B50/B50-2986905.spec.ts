import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2986905Test.scala.
test("B50-2986905", async ({ page }) => {
	await runZTL(
		`<listbox name="lb" mold="select">
			<listitem id="li" label="label" value="value"/>
		</listbox>`,
	);
	await expect(page.locator("zk=$li")).toHaveAttribute("value", "value");
});
