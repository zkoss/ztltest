import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1377Test.scala.
test("B60-ZK-1377", async ({ page }) => {
	await runZTL(
		`<zk>
			<label multiline="true">
	1. in Chrome, edit textbox1 and tab, it should focus on textbox2 and select all of textbox2 and the window title should change to the value you edited.
	2. in IE, edit textbox1 and tab, it should focus on textbox2 and select all of textbox2 and the window title should change to the value you edited.
	</label>
			<window id="win" title="no title" border="normal">
				<vlayout>
					<label id="lb" value="no value"/>
					<textbox id="tb1" onChange='win.title = self.value' value="Title 1" />
					<textbox id="tb2" onChange='lb.value = self.value' value="Label 1" />
					<textbox id="tb3" onChange='win.title = self.value' value="Title 3" />
				</vlayout>
			</window>
		</zk>`,
	);
	const box = page.locator("zk=.z-textbox:eq(0)"); // the "Title 1" textbox
	await box.click();
	await box.clear();
	await box.pressSequentially("123");
	await box.press("Tab");
	const cap = page.locator("zk=.z-window-embedded").locator("zkn=cap"); // its title
	await expect(cap, "the window title should change to the value you edited").toContainText("123");
});
