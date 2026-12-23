import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1599788Test.scala.
test("B30-1599788", async ({ page }) => {
	await runZTL(
		`<zk>
			<vbox>
				<grid width="200px">
					<columns>
						<column label="aa"/>
						<column label="bb"/>
					</columns>
					<rows id="serverRows">
					</rows>
				</grid>
				Rows: <label id="rowNr"/>
			</vbox>
			<zscript>
				int cnt = 0;
			</zscript>
			<timer id="timer" delay="50" repeats="true" running="false">
				<attribute name ="onTimer">
					serverRows.getChildren().clear();
					Row row = new Row();
					row.setParent(serverRows);
					Label label = new Label();
					label.setParent(row);
					label.setId("l" + ++cnt);
					label.setValue(cnt + "");
					label = new Label();
					label.setParent(row);
					label.setValue("label1_1-"+ cnt);
					row = new Row();
					row.setParent(serverRows);
					Label label = new Label();
					label.setParent(row);
					label.setValue("label2-" + cnt);
					label = new Label();
					label.setParent(row);
					label.setValue("label2_2-" + cnt);
					rowNr.setValue(cnt + "");
				</attribute>
			</timer>
			<button id="stop" label="Stops timer" onClick="timer.stop()"/>
			<button id="start" label="Starts timer" onClick="timer.start()"/>
		</zk>`,
	);
	const serverRows = page.locator("zk=$serverRows");
	const rowNr = page.locator("zk=$rowNr");
	const stop = page.locator("zk=$stop");
	const start = page.locator("zk=$start");
	for (let i = 1; i < 5; i++) {
		const ticks = await rowNr.innerText();
		await start.click();
		await expect(rowNr).not.toHaveText(ticks); // the timer's next tick has arrived
		await stop.click();
		await waitResponse(); // the check below must see the timer stopped
		await expect(firstChild(firstChild(serverRows))).toHaveText(await rowNr.innerText());
	}
});
