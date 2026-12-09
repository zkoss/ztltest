import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_599Test.scala.
test("B50-ZK-599", async ({ page }) => {
	await runZTL(
		`<zk>
			<div height="25px">Both grid below should has vertical scrollbar.</div>
			<zscript><![CDATA[
				Object[] o = new Object[50];
			]]></zscript>
			<window border="normal" title="" height="500px">
				<grid id="grid1" height="40%">
					<columns>
						<column label="Grid with height=40% no scroll bar" sort="auto(name)" />
					</columns>
					<rows>
						<row forEach="\${o}">item \${forEachStatus.index}</row>
					</rows>
				</grid>
				<space spacing="15px"/>
				<grid id="grid2" height="200px">
					<columns>
						<column label="Grid with height=200px has scroll bar" sort="auto(name)" />
					</columns>
					<rows>
						<row forEach="\${o}">item \${forEachStatus.index}</row>
					</rows>
				</grid>
			</window>
		</zk>`,
	);
	const body1 = page.locator("zk=$grid1").locator("zkn=body"); // grid1's scrolling area
	const body2 = page.locator("zk=$grid2").locator("zkn=body"); // grid2's scrolling area

	await expect
		.poll(async () => (await prop(body1, "scrollHeight")) >= (await prop(body1, "clientHeight")), {
			message: "grid 1 should have vertical scrollbar",
		})
		.toBe(true);
	await expect
		.poll(async () => (await prop(body2, "scrollHeight")) >= (await prop(body2, "clientHeight")), {
			message: "grid 1 should have vertical scrollbar",
		})
		.toBe(true);
});
