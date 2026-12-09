import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F30/F30_1721273Test.scala.
test("F30-1721273", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:h2>[ 1721273 ] Event Enachment</n:h2>
			<n:ol>
				<n:li>Focus into the textbox, then you press the "Enter" key, you will see alert message</n:li>
			</n:ol>
			<textbox id="tb1" value="Support onOK event 1" onOK="alert(self.value);"/>
		</zk>`,
	);
	const tb1 = page.locator("zk=$tb1");
	await expect(page.locator("zk=@window")).toHaveCount(0);
	await tb1.focus();
	await tb1.press("Enter");
	await expect(page.locator("zk=@window")).toHaveCount(1);
});
