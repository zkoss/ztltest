import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2275Test.scala.
test("B70-ZK-2275", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2275.zul

			Purpose:

			Description:

			History:
				Thu, May 08, 2014  4:39:17 PM, Created by jumperchen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			You should not see any JS error
			<button hflex="min" image="data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEUAAAALAAAAAABAAEAAAICRAEAOw=="/>
		</zk>`,
	);
	await page.locator("zk=@button").click();
	await waitResponse(); // the check below must see what the click does
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
