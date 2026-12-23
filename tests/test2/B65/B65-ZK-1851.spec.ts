import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1851Test.scala.
test("B65-ZK-1851", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>
		<zk>
			<vlayout>
				<span>the Spinner translated a value to NAN, this should not happen after fix</span>
				<span>1. input a value</span>
				<span>2. blur the widget (-> it will format to e.g. $1)</span>
				<span>3. increase the value again using the spinner button</span>
				<hlayout>
					Spinner <spinner format="$#,##0.##"/>
				</hlayout>
				<hlayout>
					DoubleSpinner <doublespinner step="0.5" format="$#,##0.##"/>
				</hlayout>
			</vlayout>
		</zk>`,
	);
	const doVerify = async (comp: string) => {
		const spinner = page.locator(`zk=.z-${comp}`);
		const inp = spinner.locator("zkn=real"); // its input
		await inp.pressSequentially("1");
		await blurField(inp);
		await expect(inp).not.toHaveValue("NaN");
		await spinner.locator("zkn=btn-up").click(); // its up button
		await expect(inp).not.toHaveValue("NaN");
	};
	await doVerify("spinner");
	await doVerify("doublespinner");
});
