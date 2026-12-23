import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2943346Test.scala.
test("B50-2943346", async ({ page }) => {
	await runZTL(
		`<zk>
			<window id="win" title="You should see the first label is 'A long text which is...' " border="normal" width="200px">
				<zscript>
					String abc = "A long text which is not truncated even if it should.\\n" +
						"Or not?";
				</zscript>
				<label id="lb1" maxlength="20" value="\${abc}"/>
				<separator bar="true"/>
				<label id="lb2" maxlength="20" multiline="true" value="\${abc}"/>
			</window>
		</zk>`,
	);
	await expect(page.locator("zk=span.z-label:eq(0)")).toHaveText("A long text which is...");
});
