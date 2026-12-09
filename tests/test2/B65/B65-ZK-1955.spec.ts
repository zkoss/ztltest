import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1955Test.scala.
test("B65-ZK-1955", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B65-ZK-1955.zul

			Purpose:

			Description:

			History:
				Wed, Oct 23, 2013  3:47:14 PM, Created by jumperchen

		Copyright (C) 2013 Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<window border="normal">

				<label multiline="true">
		1. click the magnifying glass button
		--> focus is in bandbox, and the text states so (OK)
		2. click a row in popup
		--> focus is in bandbox, and the text states so (OK)
		3. click somewhere else outside the popup.
		--> you should see "I don't know where is focus" as the message.
		Or in IE, the bandbox will get the focus without that message.
		</label>

				<bandbox onFocus='Clients.log("focus is in bandbox")' onBlur='Clients.log("I do not know where is focus")'>
					<bandpopup style="max-height:330px;" hflex="1">
						<listbox multiple="true">


							<listhead>
								<listheader />
								<listheader></listheader>
							</listhead>

							<listitem>
								<listcell>
									<label value="listcell" />
								</listcell>
								<listcell>
									<label value="listcell" />
								</listcell>
							</listitem>

						</listbox>
					</bandpopup>
				</bandbox>
			</window>
		</zk>`,
	);
	const bb = page.locator("zk=.z-bandbox");
	const log = getZKLog();
	await bb.locator("zkn=real").focus(); // its input
	await expect(log).toContain("focus is in bandbox");

	await closeZKLog();
	await bb.locator("zkn=btn").click(); // its drop-down button
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost
	await bb.locator("zkn=pp").locator("zk=.z-listitem").click({ position: { x: 5, y: 5 } }); // the row in its popup
	await expect(log).toContain("focus is in bandbox");

	await closeZKLog();
	await page.locator("zk=.z-window-content").click();
	await expect(log).toContain("I do not know where is focus");
});
