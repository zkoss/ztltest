import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_691Test.scala.
test("B60-ZK-691", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click the create button</li>
					<li>Click the test button</li>
					<li>Then, you shall two message: "Correct" and another message starting with "Stub: [StubEvent onStub".</li>
				</ol>
			]]></html>
			<button id="btnOne" label="create"
				onClick='Executions.createComponents("/test2/B60-ZK-691-inc.zul", null, null)'/>
		</zk>`,
	);
	await page.locator("zk=$btnOne").click();
	await page.locator("zk=.z-button:contains(test)").first().click();

	await expect(
		page.locator("zk=.z-window-embedded:contains(Correct)"),
		"shall see two message: 'Correct' and another message starting with 'Stub: [StubEvent onStub'.",
	).toHaveCount(1);
	await expect(
		page.locator("zk=.z-window-embedded:contains(Stub:[StubEvent onStub)"),
		"shall see two message: 'Correct' and another message starting with 'Stub: [StubEvent onStub'.",
	).toHaveCount(1);
});
