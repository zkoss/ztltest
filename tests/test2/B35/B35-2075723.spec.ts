import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2075723Test.scala.
test("B35-2075723", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>
		<zk>
			<html><![CDATA[
				1. minimize table 3. <br />
				2. minimize table 1. <br />
				3. maximize table 1, <br />
				4. table 3 should be able to maximize again
			]]></html>
			<tablelayout id="tbl" columns="3" width="500px">
				<tablechildren id="tc1" colspan="2">
					<panel id="table1" title="table1" border="normal" maximizable="true" maximized="true"
						collapsible="true">
						<panelchildren>
							<tablelayout columns="3">
								<tablechildren>
									<panel id="table31" title="table3" border="normal" maximizable="true" maximized="true" collapsible="true">
										<panelchildren>
											<label value="Panel3" />
										</panelchildren>
									</panel>
								</tablechildren>
							</tablelayout>
							Panel
						</panelchildren>
					</panel>
				</tablechildren>
				<tablechildren>
					<panel title="table2" border="normal" maximizable="true"
						collapsible="true">
						<panelchildren>Panel2</panelchildren>
					</panel>
				</tablechildren>
				<tablechildren rowspan="2">
					<panel id="table3" title="table3" border="normal" maximizable="true" maximized="true"
						collapsible="true">
						<panelchildren>Panel3</panelchildren>
					</panel>
				</tablechildren>
				<tablechildren>
					<panel title="table4" border="normal" maximizable="true"
						collapsible="true">
						<panelchildren>Panel</panelchildren>
					</panel>
				</tablechildren>
				<tablechildren>
					<panel title="table5" border="normal" maximizable="true"
						collapsible="true">
						<panelchildren>Panel</panelchildren>
					</panel>
				</tablechildren>
				<tablechildren>
					<panel title="table6" border="normal" maximizable="true"
						collapsible="true">
						<panelchildren>Panel</panelchildren>
					</panel>
				</tablechildren>
				<tablechildren>
					<panel title="table7" border="normal" maximizable="true"
						collapsible="true">
						<panelchildren>Panel</panelchildren>
					</panel>
				</tablechildren>
				<tablechildren>
					<panel title="table8" border="normal" maximizable="true"
						collapsible="true">
						<panelchildren>Panel</panelchildren>
					</panel>
				</tablechildren>
			</tablelayout>
		</zk>`,
	);
	const table1Body = page.locator("zk=$table1").locator("zkn=body"); // table1's body
	const table31Body = page.locator("zk=$table31").locator("zkn=body"); // the body of the table3 in table1
	const table3Body = page.locator("zk=$table3").locator("zkn=body"); // the body of the other table3

	// Minimize table 3
	// the panel's collapse button
	const table3 = page.locator("zk=$table3").locator("zk=@panel").first().locator("zkn=exp");
	await table3.click();

	await expect(table3Body).toBeHidden();

	// Minimize table 3-1
	// the panel's collapse button
	const table31 = page.locator("zk=$table31").locator("zk=@panel").first().locator("zkn=exp");
	await table31.click();

	await expect(table31Body).toBeHidden();

	// Minimize table 1
	// the panel's collapse button
	const table1 = page.locator("zk=$table1").locator("zk=@panel").first().locator("zkn=exp");
	await table1.click();

	await expect(table31Body).toBeHidden();
	await expect(table1Body).toBeHidden();

	// Maximize table 1
	await table1.click();

	await expect(table1Body).toBeVisible();
	await expect(table31Body).toBeHidden();

	// Maximize table 3-1
	await table31.click();

	await waitResponse(); // the checks below must see the slide's end and the reply
	await expect(table1Body).toBeVisible();
	await expect(table31Body).toBeVisible();

	// Maximize table 3
	await table3.click();

	await expect(table3Body).toBeVisible();
});
