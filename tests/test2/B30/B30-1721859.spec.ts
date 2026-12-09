import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1721859Test.scala.
test("B30-1721859", async ({ page }) => {
	await runZTL(
		`<window xmlns:html="http://www.w3.org/1999/xhtml">
			Won't show in IE due to table structure
			<style>
				.blue { background-color: blue; }
				.green { background-color: green; }
			</style>

			Each 25%
			<hbox pack="stretch" width="100%" >
				<vbox id="v1" pack="stretch" sclass="blue" width="50%"> Left </vbox>
				<vbox id="v2" pack="stretch" sclass="green" width="50%"> Right </vbox>
			</hbox>
			Each 50%
			<hbox pack="stretch" width="100%" >
				<vbox id="v3" pack="stretch" sclass="blue" width="100%"> Left </vbox>
				<vbox id="v4" pack="stretch" sclass="green" width="100%"> Right </vbox>
			</hbox>
		</window>`,
	);
	const v1 = page.locator("zk=$v1");
	const v2 = page.locator("zk=$v2");
	const v3 = page.locator("zk=$v3");
	const v4 = page.locator("zk=$v4");
	const v1Cell = v1.locator("xpath=.."); // the hbox's cell that holds it
	const v2Cell = v2.locator("xpath=.."); // the hbox's cell that holds it
	const v3Cell = v3.locator("xpath=.."); // the hbox's cell that holds it
	const v4Cell = v4.locator("xpath=.."); // the hbox's cell that holds it
	await expect
		.poll(async () => (await measure(v1, "outerWidth")) - Math.trunc((await measure(v1Cell, "outerWidth")) / 2))
		.toBeLessThanOrEqual(2);
	await expect
		.poll(async () => (await measure(v2, "outerWidth")) - Math.trunc((await measure(v2Cell, "outerWidth")) / 2))
		.toBeLessThanOrEqual(2);
	await expectEqualWithin(measure(v3Cell, "outerWidth"), measure(v3, "outerWidth"), 1);
	await expectEqualWithin(measure(v4Cell, "outerWidth"), measure(v4, "outerWidth"), 1);
});
