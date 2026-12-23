import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_987Test.scala.
test("B60-ZK-987", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				The two Groupboxes should look identical (the one on the right should have no top border on cave DIV).
			</div>
			<hlayout>
				<groupbox mold="3d" height="200px" width="200px">
					<caption label="Groupbox"/>
					Groupbox
				</groupbox>
				<groupbox mold="3d" title="Groupbox" height="200px" width="200px">
					Groupbox
				</groupbox>
			</hlayout>
		</zk>`,
	);
	const header0 = page.locator("zk=.z-groupbox:eq(0)").locator("zkn=header"); // the left Groupbox's header
	const header1 = page.locator("zk=.z-groupbox:eq(1)").locator("zkn=header"); // the right Groupbox's header
	await expect
		.poll(async () => (await measure(header0, "height")) - (await measure(header1, "height")), {
			message:
				"The two Groupboxes should look identical (the one on the right should have no top border on cave DIV).",
		})
		.toBe(0);
});
