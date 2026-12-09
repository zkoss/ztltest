import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B36/B36_2829547Test.scala.
test("B36-2829547", async ({ page }) => {
	await runZTL(
		`<zk>
			<window title="Timebox Bug test" border="normal">
				1.Please click the Up/Down icon of the first timebox.
				<separator/>
				2.And then click the Up/Down icon of the second timebox.
				<separator/>
				3.Click the "Run Report" to see the result.
				<zscript>
					Date now = new Date();
					void showValues() {
						if (startTime.getValue().getTime() == now.getTime()) {
							alert("Error! This is a bug!");
						} else if ( endTime.getValue().getTime() == now.getTime()) {
							alert("Error! This is a bug!");
						} else {
							alert("Correct! The bug is fixed!");
						}
					}
				</zscript>
				<timebox id="startTime" value="\${now}" />
				<timebox id="endTime" value="\${now}" />
				<button id="runReport" label="Run Report" onClick="showValues()"/>
			</window>
		</zk>`,
	);
	const startTime = page.locator("zk=$startTime");
	const startInput = startTime.locator("zkn=real"); // its input
	const endTime = page.locator("zk=$endTime");
	const endInput = endTime.locator("zkn=real"); // its input

	// fix ie9 issue
	await startTime.locator("zkn=btn-up").click(); // its up button
	await startInput.focus();
	await blurField(startInput);
	await endTime.locator("zkn=btn-up").click(); // its up button
	await endInput.focus();
	await blurField(endInput);
	await page.locator("zk=$runReport").click();
	// Tony:because when event thread enable it will be highlight mode ,
	// when event thread disable will be modal mode ,
	// so we just detect the title for it.
	const message = page.locator("zk=.z-window-highlighted .z-label"); // the alert's message
	await expect(message).toHaveText("Correct! The bug is fixed!");
	await page.locator("zk=$btn1").click(); // the alert's OK button
});
