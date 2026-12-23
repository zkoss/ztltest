import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2181Test.scala.
test("B70-ZK-2181", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>the radio should be checked</div>
			<radiogroup id="rg" hflex="1">
				<radio checked="true" label="radio" />
			</radiogroup>
			<span hflex="1">
				<radio checked="true" label="radio" />
			</span>
		</zk>`,
	);
	await expect(page.locator("zk=input[checked=checked]"), "the radio should be checked").toHaveCount(2);
});
