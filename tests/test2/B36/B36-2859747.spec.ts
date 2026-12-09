import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2859747Test.scala.
test("B36-2859747", async ({ page }) => {
	await runZTL(
		`<zk>
			Please click the "Text" header (it means upon the word.), and it should be sorted as well.
			<grid>
				<columns sizable="true">
					<column sort="auto">
						Text
					</column>
					<column label="Content"/>
				</columns>
				<rows>
					<row>
						<label value="File:"/>
						<textbox width="98%"/>
					</row>
					<row>
						<label value="Type:"/>
						<hbox>
							<listbox rows="1" mold="select">
								<listitem label="Java Files,(*.java)"/>
								<listitem label="All Files,(*.*)"/>
							</listbox>
							<button label="Browse..."/>
						</hbox>
					</row>
					<row>
						<label value="Options:"/>
						<textbox rows="3" width="98%"/>
					</row>
				</rows>
			</grid>
		</zk>`,
	);
	await page.locator("zk=@column:eq(0)").click({ position: { x: 2, y: 2 } });
	await expect(page.locator("zk=@row:eq(1) @label")).toHaveText("Options:"); // the click's change has arrived
	await expect(page.locator("zk=@row:eq(0) @label")).toHaveText("File:");
	await expect(page.locator("zk=@row:eq(1) @label")).toHaveText("Options:");
	await expect(page.locator("zk=@row:eq(2) @label")).toHaveText("Type:");
});
