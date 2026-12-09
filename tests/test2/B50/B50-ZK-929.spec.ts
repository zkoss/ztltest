import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_929Test.scala.
test("B50-ZK-929", async ({ page }) => {
	await runZTL(
		`<?taglib uri="http://www.zkoss.org/dsp/web/core" prefix="c" ?>
		<zk>
			<label value='\${c:replace("ZK-123-ZK-456-ZK", "ZK", "Hello ZK!")}'/>
			<separator/>
			(It should be [<label value='Hello ZK!-123-Hello ZK!-456-Hello ZK!'/>
			] )
			<separator/>
			<separator/>
			<label value='\${c:replace("ZKZKZK-456", "ZK", "ZKTest")}'/>
			<separator/>
			(It should be [<label value='ZKTestZKTestZKTest-456'/>
			] )
		</zk>`,
	);
	await expect(page.locator("zk=.z-label:eq(0)"), "should be Hello ZK!-123-Hello ZK!-456-Hello ZK!").toHaveText(
		"Hello ZK!-123-Hello ZK!-456-Hello ZK!",
	);
	await expect(page.locator("zk=.z-label:eq(4)"), "should be ZKTestZKTestZKTest-456").toHaveText(
		"ZKTestZKTestZKTest-456",
	);
});
