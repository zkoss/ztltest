import { test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_536Test.scala.
test("F60-ZK-536", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Each groupbox below should have title.</li>
				</ol>
			]]></html>
			<hbox>
				<groupbox id="gbxOne" width="200px" height="200px" title="groupbox one" open="false" />
				<groupbox id="gbxTwo" width="200px" mold="3d" height="200px" title="groupbox two" open="false" />
			</hbox>
		</zk>`,
	);
});
