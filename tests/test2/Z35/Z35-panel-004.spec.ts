import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z35/Z35_panel_004Test.scala.
test("Z35-panel-004", async ({ page }) => {
	await runZTL(
		`<window>
			<panel id="p1" title="Panel Component" border="normal" width="500px" maximizable="true" minimizable="true">
				<panelchildren>
					<grid width="100%">
						<columns>
							<column label="Name" />
							<column label="Description" />
						</columns>
						<rows>
							<row>
								<label value="Ivan" />
								<label value="MIS" />
							</row>
							<row>
								<label value="ohpizz" />
								<label value="Testing" />
							</row>
						</rows>
					</grid>
				</panelchildren>
			</panel>
			<button id="btn1" label="Change maximized">
				<attribute name="onClick">
					p1.maximized=!p1.maximized;
				</attribute>
			</button>
			<button id="btn2" label="Close">
				<attribute name="onClick">
					p1.open = !p1.open;
					self.label = p1.open == true ? "close" : "open";
				</attribute>
			</button>
			<button id="btn3" label="Change minimized">
				<attribute name="onClick">
					p1.minimized=!p1.minimized;
				</attribute>
			</button>
			<separator />
			1. Click "Change maximized" button. There shouldn't be a space between panel and bottons.
			<separator />
			2. Then click "Close" button and open it. The space is disappeared.
			<separator />
			3. Then click "Change minimized" twice. The panel's layout shouldn't be out of expected.
		</window>`,
	);
	const p1 = page.locator("zk=$p1");
	const body = page.locator("zk=.z-panel-body");
	const width = await measure(p1, "outerWidth");
	await page.locator("zk=$btn1").click();
	await expect(measure(p1, "outerWidth")).not.toBe(width);
	await expect(body).toBeVisible();

	await page.locator("zk=$btn2").click();
	await expect(body).toBeHidden();

	await page.locator("zk=$btn2").click();
	await expect(body).toBeVisible();

	await page.locator("zk=$btn3").click();
	await expect(page.locator("zk=.z-panel")).toBeHidden();

	await page.locator("zk=$btn3").click();
	await expect(page.locator("zk=.z-panel")).toBeVisible();
});
