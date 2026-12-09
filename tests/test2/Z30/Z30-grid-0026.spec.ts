import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/Z30/Z30_grid_0026Test.scala.
test("Z30-grid-0026", async ({ page }) => {
	await runZTL(
		`<zk>
			The update of list cell freeze IE.<separator/>

			You can update/add/remove the grid via timer, and the browser window should not be frozen. (IE only)

			<window title="test Grid" height="500px" contentStyle="overflow:auto;width:800px;height:400px;position:relative" border="normal">

				<zscript><![CDATA[

					String[] testArr = new String[30];
					for(int i=0;i<30;i++)
						testArr[i] = "s"+i;

					void updateCell(){
						c11.setValue("c11:"+new java.util.Date());
						ckk.setValue("ckk"+new java.util.Date());
					}

					void removeRow(){
						lb.rows.getChildren().remove(1);
					}

					void addRow(){
						Row item = new Row();
						new Label(""+(System.currentTimeMillis()>>>3)).setParent(item);
						new Label("A1").setParent(item);
						new Label("A2").setParent(item);
						new Label("A3").setParent(item);
						new Label("A4").setParent(item);
						new Label("A5").setParent(item);
						new Label("A6").setParent(item);
						new Label("A7").setParent(item);
						new Label("A8").setParent(item);
						new Label("A9").setParent(item);

						lb.rows.getChildren().add(lb.rows.getChildren().size() - 1,item);
					}


				]]></zscript>
				<button id="btnStart" label="start timer" onClick="timer.start()"/>
				<button id="btnStop" label="stop timer" onClick="timer.stop()"/>| <checkbox id="update" checked="true" />Update | <checkbox id="add" />Add |
				<checkbox id="remove"/>Remove (stop at last 3 rows)
				<timer id="timer" delay="1500" repeats="true" running="false">
					<attribute name="onTimer"><![CDATA[
						if (update.checked)
							updateCell();
						if(add.checked){
							addRow();
						}
						if(remove.checked && lb.rows.getChildren().size()>3){
							removeRow();
						}
					]]></attribute>
				</timer>


				<grid id="lb">
					<columns sizable="true">
						<column label="Col 0"/>
						<column label="L-col 1" align="left"/>
						<column label="C-col 2" align="center"/>
						<column label="R-col 3" align="right"/>
						<column label="Col 4"/>
						<column label="Col 5"/>
						<column label="Col 6"/>
						<column label="Col 7"/>
						<column label="Col 8"/>
						<column label="Col 9"/>
					</columns>
					<rows>
						<row>
							<label value="0" id="c11"/>
							<label value="1"/>
							<label value="2"/>
							<label value="3"/>
							<label value="4"/>
							<label value="5"/>
							<label value="6"/>
							<label value="7"/>
							<label value="8"/>
							<label value="9"/>
						</row>
						<row forEach="\${testArr}">
							<label value="\${each}.0"/>
							<label value="\${each}.1"/>
							<label value="\${each}.2"/>
							<label value="\${each}.3"/>
							<label value="\${each}.4"/>
							<label value="\${each}.5"/>
							<label value="\${each}.6"/>
							<label value="\${each}.7"/>
							<label value="\${each}.8"/>
							<label value="\${each}.9"/>
						</row>
						<row>
							<label value="0"/>
							<label value="1"/>
							<label value="2"/>
							<label value="3"/>
							<label value="4"/>
							<label value="5"/>
							<label value="6"/>
							<label value="7"/>
							<label value="8"/>
							<label value="9" id="ckk"/>
						</row>
					</rows>
				</grid>


			</window>



		</zk>`,
	);
	const rows = page.locator("zk=@row");
	const firstLabel = page.locator("zk=@row:eq(0) @label:eq(0)");
	const add = page.locator("zk=$add").locator("zkn=real"); // its input
	const remove = page.locator("zk=$remove").locator("zkn=real"); // its input
	await expect(rows).toHaveCount(32);

	await expect(firstLabel).toHaveText("0");

	// Marble draws its own box over the input, and the click lands on that box
	await add.click({ force: true });
	await expect(add).toBeChecked();
	await page.locator("zk=$btnStart").click();

	await page.waitForTimeout(3200); // the started timer adds rows meanwhile

	const amount = await rows.count();
	// Marble draws its own boxes over the inputs, and the clicks land on those boxes
	await add.click({ force: true });
	await remove.click({ force: true });

	await expect(add).not.toBeChecked();
	await expect(remove).toBeChecked();

	await expect(firstLabel).not.toHaveText("0");

	await page.waitForTimeout(3200); // the timer now removes rows meanwhile

	await page.locator("zk=$btnStop").click();
	await waitResponse(); // the counts below must come after the reply has stopped the timer
	const newamount = await rows.count();
	expect(newamount).toBeLessThan(amount);
	await page.waitForTimeout(1700); // the stopped timer must not change the rows

	await expect(rows).toHaveCount(newamount);
});
