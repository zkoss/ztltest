import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_503Test.scala.
test("F60-ZK-503", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>Click the test button, you shoould see two window without any problem.</div>
			<button id="btn" label="test">
				<attribute name="onClick">
					Idspace is = new Idspace();
					Window win = new Window();
					win.setId("win");
					win.setTitle("test window");
					win.setBorder("normal");
					win.setParent(is);

					Idspace isTwo = new Idspace();
					Window winTwo = new Window();
					winTwo.setId("win");
					winTwo.setTitle("test window");
					winTwo.setBorder("normal");
					winTwo.setParent(isTwo);
					isTwo.setParent(is);
					is.setParent(div);
				</attribute>
			</button>
			<div id="div"></div>
		</zk>`,
	);
	await page.locator("zk=$btn").click();
	await expect(page.locator("zk=@window")).toHaveCount(2); // the click's change has arrived
	await expect(page.locator("zk=.z-window-modal"), "Should no Exception").toHaveCount(0);
});
