import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";
declare const zk: any;

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3035230Test.scala.
test("B50-3035230", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				String[] datas = new String[50];
			]]></zscript>
			<html><![CDATA[ <h1>Grid sizedByContent</h1> ]]></html>
			<hbox>
				<vbox>
					<label value="grid has 300px width" />
					<grid sizedByContent="true" height="200px" width="300px">
						<columns>
							<column id="c1" label="col 1" />
							<column id="c2" label="col 2" />
						</columns>
						<rows>
							<row forEach="\${datas}">
								<label value="item" />
								<label value="item" />
							</row>
						</rows>
					</grid>
				</vbox>
				<separator orient="vertical" />
				<vbox>
					<label value="grid without width in a div with 300px width" />
					<div width="300px">
						<grid sizedByContent="true" height="200px">
							<columns>
								<column id="c3" label="col 1" />
								<column id="c4" label="col 2" />
							</columns>
							<rows>
								<row forEach="\${datas}">
									<label value="item" />
									<label value="item" />
								</row>
							</rows>
						</grid>
					</div>
				</vbox>
			</hbox>
		</zk>`,
	);
	const c1 = page.locator("zk=$c1");
	const c2 = page.locator("zk=$c2");
	const c3 = page.locator("zk=$c3");
	const c4 = page.locator("zk=$c4");
	const widthBesideText = async (col: Locator) =>
		(await measure(col, "outerWidth")) - (await evaluateWidget(col, (w) => zk(w.$n("cave")).textWidth()));
	await expect
		.poll(async () => Math.abs((await widthBesideText(c1)) - (await widthBesideText(c2))), {
			message: "both columns of the 300px grid should be sized by their content",
		})
		.toBeLessThanOrEqual(3);
	await expect
		.poll(async () => Math.abs((await widthBesideText(c3)) - (await widthBesideText(c4))), {
			message: "both columns of the grid in the 300px div should be sized by their content",
		})
		.toBeLessThanOrEqual(3);
});
