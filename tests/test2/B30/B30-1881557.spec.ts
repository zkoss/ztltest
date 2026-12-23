import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1881557Test.scala.
test("B30-1881557", async ({ page }) => {
	await runZTL(
		`<zk xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:ol>
				<n:li>Clicks textbox (to gain focus), </n:li>
				<n:li>Clicks other place (to lose focus), and then you shall see nothing happen.<n:br />(if a messagebox is shown, that's wrong. )</n:li>

			</n:ol>
			<window>
				<textbox id="test" onChange='alert("1");' constraint="no negative,no zero"/>
			</window>
		</zk>`,
	);
	// 2010/10/27:TonyQ
	//
	// @browsers ie6,ie7,ie8,chrome,firefox,safari402
	// @version zk505
	const $test = page.locator("zk=$test");
	await $test.focus();
	await blurField($test);
	await waitResponse(); // the check below must see the reply
	// There should only exist the main window,
	// if there appear two window , that means the alert is out ,
	// and that's incorrect for our test case!
	await expect(page.locator("zk=@window")).toHaveCount(1);
	// make ture the focus and blur works , we test another case.
	await $test.focus();
	await $test.pressSequentially("123");
	await blurField($test);
	await expect(page.locator("zk=@window")).toHaveCount(2);
});
