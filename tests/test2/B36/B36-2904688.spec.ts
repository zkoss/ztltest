import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2904688Test.scala.
test("B36-2904688", async ({ page }) => {
	await runZTL(
		`<button label="Click Me!, you should see 'The bug is fixed!' ">
			<attribute name="onClick">{
				import java.io.*;
				DefaultTreeNode stn = new DefaultTreeNode(null, null);
				ByteArrayOutputStream boa = new ByteArrayOutputStream();
				new ObjectOutputStream(boa).writeObject(stn);
				byte[] bs = boa.toByteArray();
				Object l = new ObjectInputStream(new ByteArrayInputStream(bs)).readObject();
				alert("The bug is fixed!");
			}</attribute>
		</button>`,
	);
	await page.locator("zk=@button").click();
	const alert = page.locator('zk=@window[title="ZK Test"]'); // ZK's alert
	await expect(alert.locator("zk=@label")).toHaveText("The bug is fixed!");
});
