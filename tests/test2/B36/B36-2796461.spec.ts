import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2796461Test.scala.
test("B36-2796461", async ({ page }) => {
	await runZTL(
		`<zk>
			<style>
				.z-calendar {
					width: 360px;
				}
				.z-calendar-cell {
					font-size: 20px;
				}
			</style>
			Please press the icon on the right of the box, and then the popup should not appear with a scroll bar.
			<datebox id="db"/>
		</zk>`,
	);
	const db = page.locator("zk=$db");
	await db.locator("zkn=btn").click(); // its drop-down button
	const pp = db.locator("zkn=pp"); // its popup
	await expectEqualWithin(prop(pp, "scrollHeight"), measure(pp, "outerHeight"), 6);
});
