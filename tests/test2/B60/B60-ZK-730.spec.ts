import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_730Test.scala.
test("B60-ZK-730", async ({ page }) => {
	await runZTL(
		`<zk:zk xmlns:zul="zul" xmlns:zk="zk">
			You shall see two buttons below that look the same.
			<separator bar="true"/>
			<button label="01234">
				<attribute name="width">
					<![CDATA[ 200px ]]>
				</attribute>
			</button>
			<zul:button label="01234">
				<zk:attribute name="width">
					<![CDATA[ 200px ]]>
				</zk:attribute>
			</zul:button>
		</zk:zk>`,
	);
	const btn0 = page.locator("zk=.z-button[style]").nth(0); // the left button
	const btn1 = page.locator("zk=.z-button[style]").nth(1); // the right button
	const msg = "You shall see two buttons below that look the same.";
	await expectEqual(measure(btn0, "width"), measure(btn1, "width"), msg);
	await expectEqual(
		prop(btn0.locator("zk=.z-button"), "textContent"),
		prop(btn1.locator("zk=.z-button"), "textContent"),
		msg,
	);
});
