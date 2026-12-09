import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3278524Test.scala.
test("B50-3278524", async ({ page }) => {
	await runZTL(
		`<tabbox>
			<tabs>
				<tab label="Hi"/>
			</tabs>
			<tabpanels>
				<tabpanel>
					You shall see a log (at the right bottom) showing "false"
					<include src="/test2/B50-3278524-inc.html"/>
				</tabpanel>
			</tabpanels>
		</tabbox>`,
	);
	await expect(getZKLog(), "Should appear a log message 'false'").toContain("false");
});
