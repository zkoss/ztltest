import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2568Test.scala.
test("B70-ZK-2568", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B70-ZK-2568.zul

			Purpose:

			Description:

			History:
				Wed, Feb 04, 2015  8:32:32 PM, Created by Chunfu

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<zk>
			<grid width="100%">
				<rows>
					<group>
						<label value="Group1: (gp1)"/>
					</group>
					<row>
						<cell><label value="abc" /></cell>
					</row>
				</rows>
			</grid>
			<listbox width="100%">
				<listgroup label="Listgroup" />
				<listitem>
					<listcell><label value="abc" /></listcell>
				</listitem>
			</listbox>
		</zk>`,
	);
	await expect(page.locator("zk=.z-group-inner").first()).not.toHaveAttribute("colspan", "2");
	await expect(page.locator("zk=.z-listgroup-inner").first()).not.toHaveAttribute("colspan", "2");
});
