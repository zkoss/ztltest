import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_462Test.scala.
test("B50-ZK-462", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				<ol>
					<li>Click 'reset label' button, the label should become 'nothing happened'.</li>
					<li>Click each checkbox twice, the label should not be changed.</li>
					<li>Maximize/Restore window by click the maximize/restore icon on the window, the label should become 'oops, test win maximized'.</li>
				</ol>
			]]></html>
			<div width="800px" height="500px">
				<label id="lb" value="nothing happened" />
				<button id="btn1" label="reset label">
					<attribute name="onClick">
						lb.setValue("nothing happened");
					</attribute>
				</button>
				<checkbox id="cb1" label="maximizable" checked="true" onCheck="win.setMaximizable(self.checked);" />
				<checkbox id="cb2" label="minimizable" onCheck="win.setMinimizable(self.checked);" />
				<checkbox id="cb3" label="closable" onCheck="win.setClosable(self.checked);" />
				<checkbox id="cb4" label="border" checked="true">
					<attribute name="onCheck">
						if (self.checked)
							win.setBorder("normal");
						else
							win.setBorder("none");
					</attribute>
				</checkbox>
				<window id="win" title="test win" maximizable="true" maximized="true" border="normal">
					<attribute name="onMaximize">
						lb.setValue("oops, test win maximized!");
					</attribute>
				</window>
			</div>
		</zk>`,
	);
	const lb = page.locator("zk=$lb");
	const btn1 = page.locator("zk=$btn1");
	const cb1 = page.locator("zk=$cb1");
	const cb2 = page.locator("zk=$cb2");
	const cb3 = page.locator("zk=$cb3");
	const cb4 = page.locator("zk=$cb4");
	const max = page.locator("zk=$win").locator("zkn=max"); // the window's maximize icon

	await btn1.click();
	await expect(prop(lb, "innerHTML")).toBe("nothing happened");
	for (const cb of [cb1, cb2, cb3, cb4]) {
		const label = cb.locator("zkn=cnt"); // its label
		await label.click();
		await label.click();
	}
	await waitResponse(); // the check below must see the replies
	await expect(prop(lb, "innerHTML")).toBe("nothing happened");
	await max.click();
	await expect(prop(lb, "innerHTML")).toBe("oops, test win maximized!");
	await btn1.click();
	await expect(prop(lb, "innerHTML")).toBe("nothing happened");
	await max.click();
	await expect(prop(lb, "innerHTML")).toBe("oops, test win maximized!");
});
