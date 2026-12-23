import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B80/B80_ZK_2496Test.scala.
test("B80-ZK-2496", async ({ page }) => {
	await runZTL();
	const pn = page.locator("zk=@panel");
	const wnx = await measure(pn, "positionLeft");
	const wny = await measure(pn, "positionTop");
	const width = await measure(pn, "outerWidth");
	const height = await measure(pn, "outerHeight");
	await dragdropTo(pn, { x: width - 2, y: height - 2 }, { x: width + 20, y: height + 20 });
	await expect(pn).toContainText(";"); // the resize's change has arrived
	await expect(measure(pn, "positionLeft")).toBe(wnx);
	await expect(measure(pn, "positionTop")).toBe(wny);
});
