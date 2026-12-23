import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1943783Test.scala.
test("B30-1943783", async ({ page }) => {
	await runZTL(
		`<zk>
			Press 'Enter' key and you will see a messagebox is shown.
			Press 'ESC' key and you will see a messagebox is shown.
			<separator/>
			<timebox onOK='alert("OK:"+self.value)' onCancel='alert("ESC:"+self.value)' focus="true"/>
			<separator/>
			<textbox onOK='alert("OK:"+self.value)' onCancel='alert("ESC:"+self.value)'/>
			<separator/>
			<datebox onOK='alert("OK:"+self.value)' onCancel='alert("ESC:"+self.value)'/>
		</zk>`,
	);
	const input = page.locator("zk=@timebox").locator("zk=input");
	const alert = page.locator('zk=@window[title="ZK Test"]'); // ZK's alert
	await input.press("Enter");
	await expect(alert).toBeVisible(); // the Enter's alert has arrived
	await expect(alert.locator("zk=@label")).not.toHaveText("OK:null");
	await alert.locator("zk=@button").click();
	await expect(alert).toHaveCount(0); // the alert has closed
	await input.press("Escape");
	await expect(alert).toBeVisible(); // the Escape's alert has arrived
	await expect(alert.locator("zk=@label")).not.toHaveText("ESC:null");
});
