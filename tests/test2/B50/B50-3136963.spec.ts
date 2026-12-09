import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3136963Test.scala.
test("B50-3136963", async ({ page }) => {
	await runZTL(
		`<zk>
			Please press the click button and the invalidate button, and each time it should only appear one message below.
			<include id="include" />
			<button id="btn1" label="click" onClick='include.src="/test2/B50-3136963_2.zul"' autodisable="+self"/>
			<button id="btn2" label="invalidate" onClick='include.invalidate()'/>
		</zk>`,
	);
	const labels = page.locator("zk=.z-label");
	let len = await labels.count();

	await page.locator("zk=$btn1").click();
	await expect(labels, "each time it should only appear one message below.").toHaveCount(len + 1);

	for (let i = 0; i < 3; i++) {
		len = await labels.count();
		await page.locator("zk=$btn2").click();
		await expect(labels, "each time it should only appear one message below.").toHaveCount(len + 1);
	}
});
