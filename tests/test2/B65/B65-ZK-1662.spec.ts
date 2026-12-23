import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1662Test.scala.
test("B65-ZK-1662", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
	1. Move Window C to center.
	2. Overlap Window B on Window C partially.
	Expected: Window B should be the topmost window.
	</label>
			<window sizable="true" mode="overlapped" border="normal" title="Window A" closable="true">
				<label value="Hello World"/>
			</window>
			<window sizable="true" mode="overlapped" border="normal" title="Window B" closable="true">
				<label value="Hello World"/>
			</window>
			<window sizable="true" mode="overlapped" border="normal" title="Window C" closable="true">
				<label value="Hello World"/>
			</window>
		</zk>`,
	);
	const windowC = page.locator("zk=.z-window-overlapped:contains(C)");
	const windowB = page.locator("zk=.z-window-overlapped:contains(B)");
	const winC = windowC.locator("zkn=cap"); // its title bar
	const winB = windowB.locator("zkn=cap"); // its title bar

	await dragdropTo(winC, { x: 10, y: 10 }, { x: 200, y: 200 });
	await dragdropTo(winB, { x: 10, y: 10 }, { x: 200, y: 200 });

	await expect
		.poll(
			async () => {
				const b_Zinx = Number(await prop(windowB, "style.zIndex"));
				const c_Zinx = Number(await prop(windowC, "style.zIndex"));
				return b_Zinx > c_Zinx;
			},
			{ message: "Window B should be the topmost window." },
		)
		.toBe(true);
});
