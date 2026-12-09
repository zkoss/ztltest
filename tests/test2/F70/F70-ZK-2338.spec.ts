import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F70/F70_ZK_2338Test.scala.
test("F70-ZK-2338", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>
		<?taglib uri="http://www.zkoss.org/dsp/web/core" prefix="c"?>
		<!--
		F70-ZK-2338.zul

			Purpose:

			Description:

			History:
				Wed, July 2, 2014  12:41:04 PM, Created by jerrychen

		Copyright (C)  Potix Corporation. All Rights Reserved.

		-->
		<window>
			You should see four words "HelloWorld", "HelloWorld3", "HelloWorld34", "HelloWorld345".
			<separator/>

			<zscript>
				public class ABC{
					public String toString(){return "World";}
				}
			</zscript>
			<zscript>
				ABC d = new ABC();
			</zscript>
			<label value="\${c:cat('Hello', d)}"/><separator/>
			<label value="\${c:cat3('Hello', d, 3)}"/><separator/>
			<label value="\${c:cat4('Hello', d, 3, 4)}"/><separator/>
			<label value="\${c:cat5('Hello', d, 3, 4, 5)}"/><separator/>
		</window>`,
	);
	const ls = page.locator("zk=@label");
	await expect(prop(ls.nth(1), "innerHTML")).toBe("HelloWorld");
	await expect(prop(ls.nth(2), "innerHTML")).toBe("HelloWorld3");
	await expect(prop(ls.nth(3), "innerHTML")).toBe("HelloWorld34");
	await expect(prop(ls.nth(4), "innerHTML")).toBe("HelloWorld345");
});
