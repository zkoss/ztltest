import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B85/B85_ZK_3943Test.scala.
test("B85-ZK-3943", async ({ page }) => {
	await runZTL();
	const checkPopupPosition = async (btn: Locator, pp: Locator) => {
		const popRightEdge = (await measure(pp, "offsetLeft")) + (await measure(pp, "outerWidth"));
		const btnRightEdge = (await measure(btn, "offsetLeft")) + (await measure(btn, "outerWidth"));
		await expectEqualWithin(popRightEdge, btnRightEdge, 2);
	};
	const serverSideButton = page.locator("zk=@button:eq(0)"); // "popup server side -> Wrong"
	const clientSideButton = page.locator("zk=@button:eq(1)"); // "popup client side -> OK"
	const mypop = page.locator("zk=$mypop");

	await serverSideButton.click();
	await expect(mypop).toBeVisible(); // the popup has opened
	await checkPopupPosition(serverSideButton, mypop);

	await clientSideButton.click();
	await waitResponse(); // the check below must see the popup reopened at this button
	await checkPopupPosition(clientSideButton, mypop);

	await windowResizeTo(1000, 800);
	await checkPopupPosition(clientSideButton, mypop);
});
