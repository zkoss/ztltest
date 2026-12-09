import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2449Test.scala.
test("B70-ZK-2449", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
		The bottom two buttons should display in the same line. (the upload and normal)
	</label>
			<div style="border: 1px solid green">
				<button label="normal1"/>
				<button label="normal2"/>
			</div>

			<div style="border: 1px solid red">
				<button label="upload" upload="true" onUpload="Clients.showNotification(event.getMedia().getName())" />
				<button label="normal"/>
			</div>
		</zk>`,
	);
	const top = page.locator("zk=.z-div").first(); // the green-bordered div
	const bottom = page.locator("zk=.z-div").last(); // the red-bordered div
	await expectEqual(measure(top, "outerHeight"), measure(bottom, "outerHeight"));
});
