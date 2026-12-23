import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2704Test.scala.
test("B70-ZK-2704", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2704.zul

			Purpose:

			Description:

			History:
				Tue, Jun 9, 2015 14:30:29 PM, Created by Jameschu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<zscript><![CDATA[
				ListModelList locales = new ListModelList();

				public void loadOnDemand(OpenEvent event) {
					if(event.isOpen()) {
						List allLocales = new ArrayList(Arrays.asList(Locale.getAvailableLocales()));
						allLocales.removeAll(locales.getSelection());
						locales.addAll(allLocales);
					} else {
						//onOpen false is never called
						locales.retainAll(locales.getSelection());
					}
				}
			]]></zscript>
			<label multiline="true">
    	1. click button to open combobox and the combobox won't immediately close
	</label>
			<combobox model="\${locales}" onOpen='loadOnDemand(event)'/>
		</zk>`,
	);
	await page.locator("zk=.z-combobox-button").click();
	await expect(page.locator("zk=@comboitem").first()).toBeVisible(); // the click's change has arrived
	const pp = page.locator("zk=.z-combobox-popup");
	await expect(pp).toHaveCount(1);
	await expect(measure(pp, "height")).toBeGreaterThan(10);
});
