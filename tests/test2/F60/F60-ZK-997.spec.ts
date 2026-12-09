import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_997Test.scala.
test("F60-ZK-997", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				1. Click on each of the 'Publish' button. You should see two messages regarding to event receiving for each click.
			</div>
			<window	apply="org.zkoss.zktest.test2.F60_ZK_997_Composer">
				<div>
					Desktop:
					<button id="dBtn" label="Publish" />
				</div>
				<div>
					Group:
					<button id="gBtn" label="Publish" />
				</div>
				<div>
					Session:
					<button id="sBtn" label="Publish" />
				</div>
				<div>
					Application:
					<button id="aBtn" label="Publish" />
				</div>
				<div id="screen" />
			</window>
		</zk>`,
	);
	const dBtn = page.locator("zk=$dBtn"); // the desktop queue's Publish button
	const gBtn = page.locator("zk=$gBtn"); // the group queue's Publish button
	const sBtn = page.locator("zk=$sBtn"); // the session queue's Publish button
	const aBtn = page.locator("zk=$aBtn"); // the application queue's Publish button
	const messages = page.locator("zk=.z-label:contains(Event received through )");

	await dBtn.click();
	await expect(messages, "Has 2 messages").toHaveCount(2);

	await gBtn.click();
	await expect(messages, "Has 4 messages").toHaveCount(4);

	await sBtn.click();
	await expect(messages, "Has 6 messages").toHaveCount(6);

	await aBtn.click();
	await expect(messages, "Has 8 messages").toHaveCount(8);
});
