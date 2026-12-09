import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_2999696Test.scala.
test("B50-2999696", async ({ page }) => {
	await runZTL(
		`<zk>
			<html>
				<![CDATA[
				<ol>
					<li>If you see no Exception, then it is OK.</li>
				</ol>
				]]>
			</html>
			<grid hflex="min" vflex="min">
				<columns>
					<column hflex="min"/>
					<column hflex="min"/>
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
						<textbox rows="3" width="99%"/>
					</row>
				</rows>
			</grid>
		</zk>`,
	);
	await expect(page.locator("zk=.z-window-highlighted").or(page.locator("zk=.z-window-modal"))).toHaveCount(0);
});
