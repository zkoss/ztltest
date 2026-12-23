import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_917Test.scala.
test("B60-ZK-917", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				Blue color should fill the entire region bound by red border.
			</div>
			<div id="div1" width="500px" height="500px" style="border: 1px solid #FF0000">
				<div id="div2" style="background: #333399" hflex="1" vflex="1" />
				<div style="position: absolute; top: 100px; left: 100px; border: 1px solid #00FF00;"
					width="100px" height="100px" />
			</div>
		</zk>`,
	);
	const div1 = page.locator("zk=$div1");
	const div2 = page.locator("zk=$div2");
	await expect
		.poll(
			async () =>
				(await measure(div1, "height")) - (await measure(div2, "height")) <= 2 &&
				(await measure(div1, "width")) - (await measure(div2, "width")) <= 2,
			{ message: "Blue color should fill the entire region bound by red border." },
		)
		.toBe(true);
});
