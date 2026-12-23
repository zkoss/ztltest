import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2904793Test.scala.
test("B36-2904793", async ({ page }) => {
	await runZTL(
		`<vbox>
			<label value="1. It is correct when you see 'onChange has been triggered!'
				after input any words into following textbox." />
			<label value="2. It is correct when you see 'onOK has been triggered!' after press Enter key." />
			<textbox id="myTextbox" onOK="okEvtLabel.setVisible(true);" onChanging="changeEvtLabel.setVisible(true);"/>
			<label id="changeEvtLabel" value="onChange has been triggered!" visible="false" />
			<label id="okEvtLabel" value="onOk has been triggered!" visible="false" />
		</vbox>`,
	);
	const myTextbox = page.locator("zk=$myTextbox");
	await myTextbox.pressSequentially("k");
	await blurField(myTextbox);
	await expect(page.locator("zk=$changeEvtLabel"), "onChange event was not triggered!").toBeVisible();
	await myTextbox.focus();
	await myTextbox.press("Enter");
	await expect(page.locator("zk=$okEvtLabel"), "onOk event was not triggered!").toBeVisible();
});
