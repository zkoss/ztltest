import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2739Test.scala.
test("B70-ZK-2739", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2739.zul

			Purpose:

			Description:

			History:
				Fri, Jun 5, 2015  14:30:29 PM, Created by Jameschu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<window border="normal" title="Test" height="500px"
				contentStyle="overflow-y:scroll;" mode="modal">
				<vlayout spacing="10px">
					<textbox />
					<label multiline="true">
    			1. Click one of the buttons in the end of the page, one new modal is created.
    			2. Click 'close'
    			3. The focus must return to the last element focused in the previous popup.(Must test in Chrome)
			</label>
					<hlayout>
						<textbox />
						<button label="Open Modal button without autodisabled" onFocus='Clients.log(self.label)'
							onClick='Executions.createComponents("test2/B70-ZK-2739_1.zul", null, null)' />
					</hlayout>
					<hlayout>
						<textbox />
						<button label="Open Modal button with autodisabled" onFocus='Clients.log(self.label)'
							onClick='Executions.createComponents("test2/B70-ZK-2739_1.zul", null, null)' autodisable="self" />
					</hlayout>
				</vlayout>
			</window>
		</zk>`,
	);
	const buttons = page.locator("zk=@button");
	const log = getZKLog();
	for (let i = 0; i <= 1; i++) {
		await buttons.nth(i).click();
		await closeZKLog();
		await page.locator("zk=@window").last().locator("zk=@button").click(); // the new modal's Close button
		await expect(log).toBe(await buttons.nth(i).textContent());
		await closeZKLog();
	}
});
