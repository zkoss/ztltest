import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2976934Test.scala.
test("B50-2976934", async ({ page }) => {
	await runZTL(
		`<zk>
			<div onClick="">
				<checkbox id="cb" label="click me"/>
			</div>
		</zk>`,
	);
	const real = page.locator("zk=$cb").locator("zkn=real"); // its input
	// Marble draws its own box over the input, and the click lands on that box
	await real.click({ force: true });
	await expect(real).toBeChecked();
});
